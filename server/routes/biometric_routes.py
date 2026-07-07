from flask import Blueprint, request, jsonify
from controllers.biometric_controller import (
    enroll_keystroke, authenticate_keystroke,
    authenticate_face, authenticate_mouse, get_trust_score
)

biometric_bp = Blueprint("biometric", __name__)


@biometric_bp.route("/keystroke-enroll", methods=["POST"])
def keystroke_enroll_route():
    """
    Body: { "user_id": "chandana", "samples": [ [ {code,type,time}, ... ], ... ] }
    `samples` is a list of typing attempts (5-8 recommended), each a list of
    raw keydown/keyup events captured by the browser.
    """
    data = request.get_json(force=True)
    user_id = data.get("user_id")
    samples = data.get("samples")

    if not user_id or not samples:
        return jsonify({"error": "user_id and samples (list) are required"}), 400

    try:
        result = enroll_keystroke(user_id, samples)
        return jsonify(result), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@biometric_bp.route("/keystroke-authenticate", methods=["POST"])
def keystroke_authenticate_route():
    """
    Body: { "user_id": "chandana", "events": [ {code,type,time}, ... ] }
    """
    data = request.get_json(force=True)
    user_id = data.get("user_id")
    events = data.get("events")

    if not user_id or not events:
        return jsonify({"error": "user_id and events (list) are required"}), 400

    return jsonify(authenticate_keystroke(user_id, events))


@biometric_bp.route("/face-authenticate", methods=["POST"])
def face_authenticate_route():
    data = request.get_json(force=True)
    return jsonify(authenticate_face(data.get("image")))


@biometric_bp.route("/mouse-authenticate", methods=["POST"])
def mouse_authenticate_route():
    data = request.get_json(force=True)
    return jsonify(authenticate_mouse(data.get("events")))


@biometric_bp.route("/trust-score/<user_id>", methods=["GET"])
def trust_score_route(user_id):
    return jsonify(get_trust_score(user_id))
