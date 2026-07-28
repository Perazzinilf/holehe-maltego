import hmac
import os
import sys

import transforms

from flask import request
from maltego_trx.registry import register_transform_function, register_transform_classes
from maltego_trx.server import app, application
from maltego_trx.handler import handle_run
from extensions import registry

TRANSFORM_AUTH_TOKEN = os.environ.get("TRANSFORM_AUTH_TOKEN", "")


@app.before_request
def require_auth_token():
    """Reject unauthenticated transform runs when TRANSFORM_AUTH_TOKEN is configured."""
    if not TRANSFORM_AUTH_TOKEN or request.path == "/":
        return None

    auth = request.authorization
    presented = ""
    if auth and auth.password:
        presented = auth.password
    elif request.headers.get("Authorization", "").startswith("Bearer "):
        presented = request.headers["Authorization"].split(" ", 1)[1]
    else:
        presented = request.headers.get("X-Transform-Token", "")

    if not hmac.compare_digest(presented, TRANSFORM_AUTH_TOKEN):
        return "Unauthorized", 401

    return None


# register_transform_function(transform_func)
register_transform_classes(transforms)

registry.write_transforms_config()
registry.write_settings_config()

handle_run(__name__, sys.argv, app)
