from maltego_trx.decorator_registry import TransformSetting

from settings import api_key_setting, language_setting


def test_api_key_setting():
    assert isinstance(api_key_setting, TransformSetting)
    assert api_key_setting.name == "api_key"
    assert api_key_setting.display_name == "API Key"
    assert api_key_setting.setting_type == "string"
    assert api_key_setting.global_setting is True
    assert api_key_setting.id == "global#api_key"
    assert api_key_setting.optional is False
    assert api_key_setting.popup is False


def test_language_setting():
    assert language_setting.name == "language"
    assert language_setting.display_name == "Language"
    assert language_setting.setting_type == "string"
    assert language_setting.default_value == "en"
    assert language_setting.optional is True
    assert language_setting.popup is True
    assert language_setting.global_setting is False
    assert language_setting.id == "language"
