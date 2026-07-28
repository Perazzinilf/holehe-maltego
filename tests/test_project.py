import os
import runpy

from maltego_trx.registry import mapping

PROJECT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "project.py")


def run_project(tmp_path, monkeypatch):
    """Execute project.py in an isolated working directory.

    ``__name__`` is not ``__main__`` under ``runpy.run_path``, so ``handle_run``
    is a no-op and no server is started.
    """
    monkeypatch.chdir(tmp_path)
    monkeypatch.setattr("sys.argv", ["project.py"])
    return runpy.run_path(PROJECT_PATH)


def test_project_registers_the_holehe_transform(tmp_path, monkeypatch):
    run_project(tmp_path, monkeypatch)

    assert "todetailsholehe" in mapping
    assert mapping["todetailsholehe"].__name__ == "ToDetailsHOLEHE"


def test_project_exposes_the_flask_app(tmp_path, monkeypatch):
    namespace = run_project(tmp_path, monkeypatch)

    assert namespace["app"].name == "maltego_trx.server"
    assert callable(namespace["application"])


def test_project_writes_transforms_config(tmp_path, monkeypatch):
    run_project(tmp_path, monkeypatch)

    lines = (tmp_path / "transforms.csv").read_text().splitlines()

    assert lines[0].startswith("Owner,Author,Disclaimer,Description,Version,Name,UIName,URL,entityName")
    row = lines[1]
    assert "todetailsholehe" in row
    assert "Email to Registered Accounts [HOLEHE]" in row
    assert "https://transforms.mro.com/run/todetailsholehe" in row
    assert "maltego.EmailAddress" in row
    assert "holehe" in row


def test_project_writes_empty_settings_config(tmp_path, monkeypatch):
    run_project(tmp_path, monkeypatch)

    lines = (tmp_path / "settings.csv").read_text().splitlines()

    assert lines[0] == "Name,Type,Display,DefaultValue,Optional,Popup"
    assert lines[1:] == []
