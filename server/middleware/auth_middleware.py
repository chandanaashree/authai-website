"""
JWT-based auth middleware - placeholder version.

Currently a permissive pass-through decorator so the frontend can be
built and demoed before real session validation exists. Replace the
body of require_auth() with real JWT decoding when ready; every route
that uses @require_auth will start enforcing it automatically.
"""

from functools import wraps
from flask import request, jsonify
import jwt

from config import JWT_SECRET


def require_auth(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        token = auth_header.replace("Bearer ", "") if auth_header else None

        # PLACEHOLDER: accept the dev placeholder token used by the
        # frontend's useAuth hook, or any token, without full validation.
        # Swap this block for real jwt.decode(...) + user lookup later.
        if not token:
            return jsonify({"error": "Missing authentication token"}), 401

        try:
            if token != "placeholder-token":
                jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid or expired token"}), 401

        return f(*args, **kwargs)
    return wrapper
