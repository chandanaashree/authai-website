from flask import Blueprint, jsonify
from controllers.admin_controller import get_users, get_fraud_alerts, get_auth_logs

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/users", methods=["GET"])
def users_route():
    return jsonify(get_users())


@admin_bp.route("/fraud-alerts", methods=["GET"])
def fraud_alerts_route():
    return jsonify(get_fraud_alerts())


@admin_bp.route("/auth-logs", methods=["GET"])
def auth_logs_route():
    return jsonify(get_auth_logs())
