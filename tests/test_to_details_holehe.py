import pytest
from maltego_trx.maltego import MaltegoMsg, MaltegoTransform
from maltego_trx.overlays import OverlayPosition, OverlayType

from extensions import registry
from transforms import ToDetailsHOLEHE as module
from transforms.ToDetailsHOLEHE import ToDetailsHOLEHE


def website_result(name, exists=True, domain=None, emailrecovery=None, phone_number=None, others=None):
    return {
        "name": name,
        "domain": domain if domain is not None else name + ".com",
        "exists": exists,
        "emailrecovery": emailrecovery,
        "phoneNumber": phone_number,
        "others": others,
    }


class FakeElapsed:
    def __init__(self, seconds):
        self._seconds = seconds

    def total_seconds(self):
        return self._seconds


class FakeResponse:
    def __init__(self, seconds):
        self.elapsed = FakeElapsed(seconds)


class FakeAsyncClient:
    def __init__(self, **kwargs):
        self.kwargs = kwargs
        self.closed = False

    async def aclose(self):
        self.closed = True


class FakeHttpx:
    def __init__(self, elapsed_seconds):
        self.elapsed_seconds = elapsed_seconds
        self.requested_urls = []
        self.clients = []

    def get(self, url):
        self.requested_urls.append(url)
        return FakeResponse(self.elapsed_seconds)

    def AsyncClient(self, **kwargs):  # noqa: N802 - mirrors httpx API
        client = FakeAsyncClient(**kwargs)
        self.clients.append(client)
        return client


@pytest.fixture
def holehe(monkeypatch):
    """Patch every holehe.core helper used by the transform."""

    class Harness:
        def __init__(self):
            self.results = []
            self.websites = []
            self.launched = []
            self.imported = []
            self.httpx = FakeHttpx(1.0)

        def setup(self, results, websites=None, elapsed_seconds=1.0):
            self.results = results
            self.websites = websites if websites is not None else [f"site-{i}" for i in range(len(results))]
            self.httpx = FakeHttpx(elapsed_seconds)

            def import_submodules(package):
                self.imported.append(package)
                return {"holehe.modules.mail.site": object()}

            def get_functions(modules):
                return self.websites

            async def launch_module(website, email, client, out):
                self.launched.append((website, email, client))
                for result in self.results:
                    out.append(result)
                self.results = []

            monkeypatch.setattr(module, "httpx", self.httpx)
            monkeypatch.setattr(module, "import_submodules", import_submodules)
            monkeypatch.setattr(module, "get_functions", get_functions)
            monkeypatch.setattr(module, "launch_module", launch_module)

    return Harness()


def build_request(email="target@example.com"):
    return MaltegoMsg(
        MaltegoXML="<MaltegoMessage><MaltegoTransformRequestMessage><Entities>"
        f'<Entity Type="maltego.EmailAddress"><Value>{email}</Value><Weight>100</Weight></Entity>'
        '</Entities><Limits SoftLimit="12" HardLimit="12"/>'
        "</MaltegoTransformRequestMessage></MaltegoMessage>"
    )


def run_transform(email="target@example.com"):
    request = build_request(email)
    response = MaltegoTransform()
    ToDetailsHOLEHE.create_entities(request, response)
    return response


def test_existing_account_creates_website_entity(holehe):
    holehe.setup([website_result("twitter", domain="twitter.com")])

    response = run_transform()

    assert len(response.entities) == 1
    entity = response.entities[0]
    assert entity.entityType == "maltego.Website"
    assert entity.value == "twitter.com"
    assert ["account_found", "Account Found", "loose", True] in entity.additionalFields
    assert entity.overlays == [
        ["#31bd2a", OverlayPosition.NORTH_WEST.value, OverlayType.COLOUR.value]
    ]


def test_missing_accounts_are_skipped(holehe):
    holehe.setup(
        [
            website_result("twitter", exists=True),
            website_result("instagram", exists=False),
            website_result("spotify", exists=None),
        ]
    )

    response = run_transform()

    assert [entity.value for entity in response.entities] == ["twitter.com"]


def test_email_recovery_creates_linked_email_entity(holehe):
    holehe.setup([website_result("adobe", emailrecovery="j***@gmail.com")])

    response = run_transform()

    email_entity = response.entities[1]
    assert email_entity.entityType == "maltego.EmailAddress"
    assert email_entity.value == "j***@gmail.com"
    assert ["link#maltego.link.label", "Label", "", "Found in adobe.com"] in email_entity.additionalFields


def test_phone_number_creates_linked_phone_entity(holehe):
    holehe.setup([website_result("mail_ru", phone_number="+33*******89")])

    response = run_transform()

    phone_entity = response.entities[1]
    assert phone_entity.entityType == "maltego.PhoneNumber"
    assert phone_entity.value == "+33*******89"
    assert ["link#maltego.link.label", "Label", "", "Found in mail_ru.com"] in phone_entity.additionalFields


def test_others_creates_phrase_entity(holehe):
    holehe.setup([website_result("github", others={"rateLimit": False})])

    response = run_transform()

    phrase_entity = response.entities[1]
    assert phrase_entity.entityType == "maltego.Phrase"
    assert phrase_entity.value == "Found from github" + str({"rateLimit": False})


def test_all_extra_details_are_added_for_a_single_website(holehe):
    holehe.setup(
        [
            website_result(
                "adobe",
                emailrecovery="j***@gmail.com",
                phone_number="+33*******89",
                others={"rateLimit": False},
            )
        ]
    )

    response = run_transform()

    assert [entity.entityType for entity in response.entities] == [
        "maltego.Website",
        "maltego.EmailAddress",
        "maltego.PhoneNumber",
        "maltego.Phrase",
    ]


def test_results_are_sorted_by_module_name(holehe):
    holehe.setup(
        [
            website_result("zoho", domain="zoho.com"),
            website_result("adobe", domain="adobe.com"),
            website_result("mail_ru", domain="mail.ru"),
        ]
    )

    response = run_transform()

    assert [entity.value for entity in response.entities] == ["adobe.com", "mail.ru", "zoho.com"]


def test_timeout_is_derived_from_gravatar_latency(holehe):
    holehe.setup([], websites=[], elapsed_seconds=2.5)

    run_transform()

    assert holehe.httpx.requested_urls == ["https://gravatar.com"]
    assert holehe.httpx.clients[0].kwargs == {"timeout": 20}


def test_client_is_closed_after_the_modules_ran(holehe):
    holehe.setup([website_result("twitter")])

    run_transform()

    assert holehe.httpx.clients[0].closed is True


def test_every_module_is_launched_with_the_requested_email(holehe):
    holehe.setup([website_result("twitter")], websites=["twitter", "instagram", "github"])

    run_transform(email="someone@example.com")

    assert sorted(website for website, _, _ in holehe.launched) == ["github", "instagram", "twitter"]
    assert {email for _, email, _ in holehe.launched} == {"someone@example.com"}
    assert {id(client) for _, _, client in holehe.launched} == {id(holehe.httpx.clients[0])}
    assert holehe.imported == ["holehe.modules"]


def test_no_results_produces_no_entities(holehe):
    holehe.setup([], websites=[])

    response = run_transform()

    assert response.entities == []


def test_run_transform_serializes_entities_to_xml(holehe):
    holehe.setup([website_result("twitter", domain="twitter.com")])

    output = ToDetailsHOLEHE.run_transform(build_request())

    assert "maltego.Website" in output
    assert "twitter.com" in output


def test_transform_is_registered_with_expected_metadata():
    meta = registry.transform_metas["todetailsholehe"]

    assert meta.display_name == "Email to Registered Accounts [HOLEHE]"
    assert meta.input_entity == "maltego.EmailAddress"
    assert meta.description == "Returns accounts associated with an email address."
    assert meta.output_entities == ["maltego.Unknown"]
    assert "todetailsholehe" not in registry.transform_settings
