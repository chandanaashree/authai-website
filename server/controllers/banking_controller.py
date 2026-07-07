"""
Banking operations - balance, transactions, transfers, beneficiaries.
Uses placeholder/dummy data for now; swap in real Mongo-backed logic
as the banking feature set is implemented.
"""

from models.transaction_model import create_transaction, get_transactions_for_user


def get_dashboard_summary(user_id):
    # Placeholder response - replace with real balance lookups.
    return {
        "balance": 124860.00,
        "savings": 345200.00,
        "account_number": "3624873707",
        "ifsc": "BANK0001234",
    }


def get_transactions(user_id):
    txs = get_transactions_for_user(user_id)
    if txs:
        return [
            {"date": t["timestamp"], "type": t["type"], "status": t["status"], "amount": t["amount"]}
            for t in txs
        ]
    # Placeholder fallback data until real transactions exist for this user
    return [
        {"date": "2026-07-06", "type": "Debit Card", "status": "completed", "amount": -1240},
        {"date": "2026-07-01", "type": "Salary Credit", "status": "completed", "amount": 62000},
    ]


def create_transfer(user_id, beneficiary_id, amount):
    # NOTE: this is exactly where the Trust Engine gate belongs -
    # check current trust score before calling create_transaction,
    # and force step-up verification for amounts above a threshold.
    tx_id = create_transaction(user_id, "Transfer", -abs(amount))
    return {"status": "completed", "transaction_id": tx_id}
