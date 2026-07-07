"""
Registration and login logic. Currently returns real DB-backed results
for register/login, but does NOT yet gate login behind biometric trust
score - that check gets added here once biometric_controller returns
real (non-placeholder) scores.
"""

import jwt
from datetime import datetime, timedelta, timezone

from config import JWT_SECRET, JWT_EXPIRY_HOURS
from models.user_model import create_user, verify_password, find_by_username


def register(data):
    required = ["fullName", "email", "mobile", "username", "password"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return {"error": f"Missing fields: {', '.join(missing)}"}, 400

    if find_by_username(data["username"]):
        return {"error": "Username already taken"}, 409

    user_id = create_user(
        full_name=data["fullName"],
        email=data["email"],
        mobile=data["mobile"],
        username=data["username"],
        password=data["password"],
    )
    return {"status": "registered", "user_id": user_id}, 201


def login(data):
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return {"error": "username and password are required"}, 400

    if not verify_password(username, password):
        return {"error": "Invalid credentials"}, 401

    # NOTE: real flow will pause here and require face_authenticate +
    # keystroke_authenticate to run before issuing a token, then check
    # the fused trust score before allowing "allow" vs "otp" vs "deny".
    token = jwt.encode(
        {"username": username, "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRY_HOURS)},
        JWT_SECRET,
        algorithm="HS256",
    )
    return {"status": "logged_in", "token": token, "username": username}, 200
