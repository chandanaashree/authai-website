"""
User model - thin wrapper around the SQLite `users` table.
No AI/biometric columns yet; face_embedding / keystroke_profile /
mouse_profile will be added here (as new columns or a linked table)
once those modules are ready.
"""

import bcrypt
from services.db import get_conn


def create_user(full_name, email, mobile, username, password):
    password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt())
    with get_conn() as conn:
        cursor = conn.execute(
            """INSERT INTO users (full_name, email, mobile, username, password_hash, role)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (full_name, email, mobile, username, password_hash, "customer"),
        )
        conn.commit()
        return cursor.lastrowid


def find_by_username(username):
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM users WHERE username = ?", (username,)).fetchone()
    return dict(row) if row else None


def verify_password(username, password):
    user = find_by_username(username)
    if not user:
        return False
    return bcrypt.checkpw(password.encode(), user["password_hash"])
