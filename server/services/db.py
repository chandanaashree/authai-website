"""
SQLite connection + schema, shared across all models.

Kept deliberately simple - a single local file (authai.db), created
automatically the first time the app runs. No separate database server
to install or start. Swap for MongoDB/Postgres later if you outgrow this;
only this file and the model files would need to change.
"""

import sqlite3
import json
from datetime import datetime, timezone
from contextlib import contextmanager
from config import DB_PATH


def init_db():
    with get_conn() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                mobile TEXT,
                username TEXT UNIQUE NOT NULL,
                password_hash BLOB NOT NULL,
                role TEXT DEFAULT 'customer'
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS transactions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                type TEXT NOT NULL,
                amount REAL NOT NULL,
                status TEXT DEFAULT 'completed',
                timestamp TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS beneficiaries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                name TEXT NOT NULL,
                account_number TEXT NOT NULL,
                ifsc TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS keystroke_profiles (
                user_id TEXT PRIMARY KEY,
                feature_vectors TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.commit()


@contextmanager
def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def save_keystroke_profile(user_id: str, feature_vectors: list):
    """feature_vectors: list of 31-length float lists (one per enrollment sample)."""
    with get_conn() as conn:
        conn.execute(
            """INSERT INTO keystroke_profiles (user_id, feature_vectors, created_at)
               VALUES (?, ?, ?)
               ON CONFLICT(user_id) DO UPDATE SET feature_vectors=excluded.feature_vectors,
                                                   created_at=excluded.created_at""",
            (user_id, json.dumps(feature_vectors), datetime.now(timezone.utc).isoformat()),
        )
        conn.commit()


def get_keystroke_profile(user_id: str):
    with get_conn() as conn:
        row = conn.execute(
            "SELECT feature_vectors FROM keystroke_profiles WHERE user_id = ?", (user_id,)
        ).fetchone()
    return json.loads(row[0]) if row else None


def get_all_keystroke_profiles():
    """Used at Flask startup to retrain every enrolled user's in-memory SVM."""
    with get_conn() as conn:
        rows = conn.execute("SELECT user_id, feature_vectors FROM keystroke_profiles").fetchall()
    return {r[0]: json.loads(r[1]) for r in rows}
