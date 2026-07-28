import re

import httpx
import trio

from maltego_trx.maltego import MaltegoTransform, MaltegoMsg
from maltego_trx.transform import DiscoverableTransform
from maltego_trx.maltego import OverlayPosition, OverlayType
from extensions import registry
from holehe.core import import_submodules, get_functions, launch_module

EMAIL_MAX_LENGTH = 254
EMAIL_PATTERN = re.compile(r"^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+@[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)+$")


@registry.register_transform(display_name="Email to Registered Accounts [HOLEHE]", input_entity="maltego.EmailAddress",
                             description='Returns accounts associated with an email address.',
                             settings=[],
                             output_entities=["maltego.Unknown"])
class ToDetailsHOLEHE(DiscoverableTransform):

    @classmethod
    def create_entities(cls, request: MaltegoMsg, response: MaltegoTransform):

        email = (request.Value or "").strip()
        if len(email) > EMAIL_MAX_LENGTH or not EMAIL_PATTERN.match(email):
            response.addUIMessage("Input is not a valid email address.", "PartialError")
            return

        async def maincore():

            def get_timeout():
                """Get Timeout from Gravatar.com"""
                try:
                    check_timeout = httpx.get("https://gravatar.com")
                except httpx.HTTPError:
                    return 10
                timeout_value = int(check_timeout.elapsed.total_seconds() * 6) + 5
                return timeout_value

            # Import Modules
            modules = import_submodules("holehe.modules")
            websites = get_functions(modules)
            # Get timeout
            timeout = get_timeout()
            # Def the async client
            client = httpx.AsyncClient(timeout=timeout)
            # Launching the modules
            results = []
            async with trio.open_nursery() as nursery:
                for website in websites:
                    nursery.start_soon(launch_module, website, email, client, results)

            # Sort by modules names
            out = sorted(results, key=lambda i: i['name'])
            # Close the client
            await client.aclose()

            for website in out:

                if website["exists"]:
                    web = response.addEntity("maltego.Website", website["domain"])
                    web.addProperty("account_found", "Account Found", "loose", True)
                    web.addOverlay("#31bd2a", OverlayPosition.NORTH_WEST, OverlayType.COLOUR)

                    if website["emailrecovery"] is not None:
                        recovery_email = response.addEntity("maltego.EmailAddress", website["emailrecovery"])
                        recovery_email.setLinkLabel("Found in " + website["domain"])

                    if website["phoneNumber"] is not None:
                        phone = response.addEntity("maltego.PhoneNumber", website["phoneNumber"])
                        phone.setLinkLabel("Found in " + website["domain"])

                    if website["others"] is not None:
                        response.addEntity("maltego.Phrase", "Found from " + website["name"] + str(website["others"]))

        trio.run(maincore)
