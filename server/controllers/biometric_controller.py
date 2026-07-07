"""
Biometric controller.

Keystroke is now REAL (wired to ml/keystroke_model.py, an SVM trained on
the CMU dataset + each user's own live enrollment samples). Face and
mouse are still placeholders - swap their bodies for real logic the same
way keystroke was done here, without touching routes or the frontend.
"""

from ml.keystroke_model import get_keystroke_service
from ml.keystroke_features import build_features_from_events, KeystrokeCaptureError
from services.db import save_keystroke_profile, get_keystroke_profile


def enroll_keystroke(user_id, samples):
    """samples: list of event-lists, one per typing attempt during registration.
    Each event-list: [{"code": "...", "type": "down"|"up", "time": float}, ...]
    """
    feature_vectors = []
    for i, events in enumerate(samples):
        try:
            feature_vectors.append(build_features_from_events(events))
        except KeystrokeCaptureError as e:
            raise ValueError(f"Sample {i + 1}: {e}")

    service = get_keystroke_service()
    result = service.enroll(user_id, feature_vectors)

    # Persist raw feature vectors so the model can be rebuilt after a restart
    # (see app.py, which retrains every enrolled user's model at startup).
    save_keystroke_profile(user_id, feature_vectors)
    return result


def authenticate_keystroke(user_id, events):
    """events: one typing attempt's event-list, same shape as one entry of
    `samples` in enroll_keystroke."""
    service = get_keystroke_service()

    if not service.is_enrolled(user_id):
        # Try to lazily rebuild from DB (e.g. first request after a restart
        # raced ahead of app.py's startup retraining).
        stored = get_keystroke_profile(user_id)
        if stored is None:
            return {"score": 0.0, "status": "Rejected", "error": "No keystroke profile enrolled for this user."}
        service.enroll(user_id, stored)

    try:
        features = build_features_from_events(events)
    except KeystrokeCaptureError as e:
        return {"score": 0.0, "status": "Rejected", "error": str(e)}

    return service.verify(user_id, features)


def authenticate_face(image_b64):
    # TODO: replace with real face embedding comparison (DeepFace reference
    # implementation already exists from the earlier design pass).
    return {"score": 0.91, "status": "Verified"}


def authenticate_mouse(events):
    # TODO: replace with real Isolation Forest anomaly score.
    return {"score": 0.89, "status": "Verified"}


def get_trust_score(user_id):
    # TODO: replace face_score/mouse_score with real values once those
    # modules are wired up the same way keystroke was above.
    face, mouse = 0.91, 0.89
    keystroke = 0.87  # placeholder default when no keystroke score is passed in

    overall = round((face * 0.4) + (keystroke * 0.3) + (mouse * 0.3), 2)
    status = "Verified" if overall >= 0.8 else ("OTP Required" if overall >= 0.5 else "Denied")
    return {
        "user_id": user_id,
        "face_score": face,
        "keystroke_score": keystroke,
        "mouse_score": mouse,
        "overall_score": overall,
        "status": status,
    }
