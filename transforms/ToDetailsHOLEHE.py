import logging

from maltego_trx.maltego import MaltegoTransform, MaltegoMsg, UIM_PARTIAL, UIM_FATAL
from maltego_trx.transform import DiscoverableTransform
from maltego_trx.maltego import OverlayPosition, OverlayType
from extensions import registry
from holehe.core import *

log = logging.getLogger("maltego.transform.holehe")

DEFAULT_TIMEOUT = 10
MAX_REPORTED_MODULES = 15


def describe_exception(e: BaseException) -> str:
    """Readable one-liner for an exception, unwrapping trio exception groups"""
    inner = getattr(e, "exceptions", None)
    if inner:
        return "%s, first of %d: %s" % (type(e).__name__, len(inner), describe_exception(inner[0]))
    return "%s: %s" % (type(e).__name__, e)


@registry.register_transform(display_name="Email to Registered Accounts [HOLEHE]", input_entity="maltego.EmailAddress",
                             description='Returns accounts associated with an email address.',
                             settings=[],
                             output_entities=["maltego.Unknown"])
class ToDetailsHOLEHE(DiscoverableTransform):

    @classmethod
    def create_entities(cls, request: MaltegoMsg, response: MaltegoTransform):

        async def maincore():

            def get_timeout():
                """Get Timeout from Gravatar.com, falling back to a default when unreachable"""
                try:
                    check_timeout = httpx.get("https://gravatar.com")
                    return int(check_timeout.elapsed.total_seconds() * 6) + 5
                except httpx.HTTPError as e:
                    log.warning("Could not probe gravatar.com to calibrate the timeout", exc_info=True)
                    response.addUIMessage("Could not reach gravatar.com to calibrate the timeout (%s); "
                                          "using %ss instead." % (describe_exception(e), DEFAULT_TIMEOUT),
                                          UIM_PARTIAL)
                    return DEFAULT_TIMEOUT

            email = request.Value
            # Import Modules
            modules = import_submodules("holehe.modules")
            websites = get_functions(modules)
            # Get timeout
            timeout = get_timeout()
            # Def the async client
            client = httpx.AsyncClient(timeout=timeout)
            # Launching the modules
            results = []
            try:
                async with trio.open_nursery() as nursery:
                    for website in websites:
                        nursery.start_soon(launch_module, website, email, client, results)
            except Exception as e:
                # Keep whatever the other modules found instead of discarding the whole run
                log.error("A holehe module crashed the run", exc_info=True)
                response.addUIMessage("Some holehe modules crashed (%s); results may be incomplete."
                                      % describe_exception(e), UIM_PARTIAL)
            finally:
                # Close the client
                try:
                    await client.aclose()
                except Exception:
                    log.warning("Failed to close the HTTP client", exc_info=True)

            # Sort by modules names
            out = sorted(results, key=lambda i: i['name'])

            unreachable = [website["name"] for website in out if website.get("rateLimit")]
            if unreachable:
                listed = ", ".join(unreachable[:MAX_REPORTED_MODULES])
                if len(unreachable) > MAX_REPORTED_MODULES:
                    listed += " and %d more" % (len(unreachable) - MAX_REPORTED_MODULES)
                response.addUIMessage("%d of %d modules returned no result (rate limited or errored): %s"
                                      % (len(unreachable), len(out), listed), UIM_PARTIAL)

            for website in out:

                if website["exists"]:
                    web = response.addEntity("maltego.Website", website["domain"])
                    web.addProperty("account_found", "Account Found", "loose", True)
                    web.addOverlay("#31bd2a", OverlayPosition.NORTH_WEST, OverlayType.COLOUR)

                    if website.get("emailrecovery") is not None:
                        recovery_email = response.addEntity("maltego.EmailAddress", website["emailrecovery"])
                        recovery_email.setLinkLabel("Found in " + website["domain"])

                    if website.get("phoneNumber") is not None:
                        phone = response.addEntity("maltego.PhoneNumber", website["phoneNumber"])
                        phone.setLinkLabel("Found in " + website["domain"])

                    if website.get("others") is not None:
                        response.addEntity("maltego.Phrase", "Found from " + website["name"] + str(website["others"]))

        if not request.Value:
            response.addUIMessage("No email address was provided on the input entity.", UIM_FATAL)
            return

        try:
            trio.run(maincore)
        except Exception as e:
            # Report the actual cause: the transform server would otherwise return a generic error message
            log.error("The holehe transform failed", exc_info=True)
            response.addUIMessage("Holehe lookup failed: %s" % describe_exception(e), UIM_FATAL)
