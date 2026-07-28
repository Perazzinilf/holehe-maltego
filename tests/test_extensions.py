from maltego_trx.decorator_registry import TransformRegistry

from extensions import registry


def test_registry_is_transform_registry():
    assert isinstance(registry, TransformRegistry)


def test_registry_identity():
    assert registry.owner == "Mario Rojas"
    assert registry.author == "Mario Rojas <mariro_ch@hotmail.com>"
    assert registry.host_url == "https://transforms.mro.com"
    assert registry.seed_ids == ["holehe"]
    assert registry.version == "0.1"


def test_registry_has_no_global_settings_or_oauth():
    assert not registry.global_settings
    assert not registry.oauth_settings_id
