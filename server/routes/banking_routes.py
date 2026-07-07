from flask import Blueprint, request, jsonify
from controllers.banking_controller import get_dashboard_summary, get_transactions, create_transfer
from middleware.auth_middleware import require_auth

banking_bp = Blueprint("banking", __name__)


@banking_bp.route("/dashboard-summary/<user_id>", methods=["GET"])
@require_auth
def dashboard_summary_route(user_id):
    return jsonify(get_dashboard_summary(user_id))


@banking_bp.route("/transactions/<user_id>", methods=["GET"])
@require_auth
def transactions_route(user_id):
    return jsonify(get_transactions(user_id))


@banking_bp.route("/transfer", methods=["POST"])
@require_auth
def transfer_route():
    data = request.get_json(force=True)
    result = create_transfer(data.get("user_id"), data.get("beneficiary_id"), data.get("amount", 0))
    return jsonify(result)
