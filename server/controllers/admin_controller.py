"""
Admin portal data - placeholder/dummy data until real aggregation
queries against MongoDB are written.
"""


def get_users():
    return [
        {"name": "Chandana R", "username": "chandana", "status": "active"},
        {"name": "John Mathew", "username": "johnm", "status": "active"},
        {"name": "Alex Peters", "username": "alexp", "status": "suspended"},
    ]


def get_fraud_alerts():
    return [
        {"user": "alexp", "detail": "Mouse dynamics deviation during ₹45,000 transfer", "severity": "danger"},
        {"user": "johnm", "detail": "Login from new device, OTP required", "severity": "warning"},
    ]


def get_auth_logs():
    return [
        {"user": "chandana", "time": "2026-07-07 04:57", "face": 96, "keystroke": 89, "mouse": 91, "overall": 92},
        {"user": "johnm", "time": "2026-07-07 03:12", "face": 88, "keystroke": 65, "mouse": 58, "overall": 71},
        {"user": "alexp", "time": "2026-07-06 22:40", "face": 40, "keystroke": 35, "mouse": 30, "overall": 35},
    ]
