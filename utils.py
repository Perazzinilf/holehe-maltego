import httpx

from maltego_trx.maltego import MaltegoTransform, OverlayPosition, OverlayType


def get_timeout(probe_url="https://gravatar.com"):
    """Derive an HTTP timeout from a probe request's round-trip time."""
    check_timeout = httpx.get(probe_url)
    return int(check_timeout.elapsed.total_seconds() * 6) + 5


def add_found_account(response: MaltegoTransform, website):
    """Add a Website entity for a found account and mark it with an overlay."""
    web = response.addEntity("maltego.Website", website["domain"])
    web.addProperty("account_found", "Account Found", "loose", True)
    web.addOverlay("#31bd2a", OverlayPosition.NORTH_WEST, OverlayType.COLOUR)
    return web


def add_linked_entity(response: MaltegoTransform, entity_type, value, domain):
    """Add an entity linked back to the website it was found on."""
    entity = response.addEntity(entity_type, value)
    entity.setLinkLabel("Found in " + domain)
    return entity
