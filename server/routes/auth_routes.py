from flask import Blueprint, request, jsonify
from controllers.auth_controller import register, login

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register_route():
    data = request.get_json(force=True)
    body, status = register(data)
    return jsonify(body), status


@auth_bp.route("/login", methods=["POST"])
def login_route():
    data = request.get_json(force=True)
    body, status = login(data)
    return jsonify(body), status
