"""
Transaction model - placeholder structure until real balance/ledger
logic is implemented.
"""

from datetime import datetime, timezone
from services.db import get_conn


def create_transaction(user_id, tx_type, amount, status="completed"):
    with get_conn() as conn:
        cursor = conn.execute(
            """INSERT INTO transactions (user_id, type, amount, status, timestamp)
               VALUES (?, ?, ?, ?, ?)""",
            (user_id, tx_type, amount, status, datetime.now(timezone.utc).isoformat()),
        )
        conn.commit()
        return cursor.lastrowid


def get_transactions_for_user(user_id, limit=50):
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT * FROM transactions WHERE user_id = ? ORDER BY id DESC LIMIT ?",
            (user_id, limit),
        ).fetchall()
    return [dict(r) for r in rows]