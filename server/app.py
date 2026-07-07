"""
AuthAI banking backend - Flask + SQLite.

Routes are grouped by concern (auth, banking, biometric, admin) and kept
thin - they just call controllers, which is where logic lives. This
mirrors the client/server folder structure the frontend team is using.
"""

from flask import Flask
from flask_cors import CORS

from services.db import init_db, get_all_keystroke_profiles
from ml.keystroke_model import get_keystroke_service
from routes.auth_routes import auth_bp
from routes.banking_routes import banking_bp
from routes.biometric_routes import biometric_bp
from routes.admin_routes import admin_bp

app = Flask(__name__)
CORS(app)  # allow the Vite dev server (different port) to call this API

init_db()  # creates authai.db and tables on first run, no-op after that

# Load the CMU background dataset once, then retrain every previously
# enrolled user's SVM from their saved feature vectors. Keeps startup a
# little slower but means logins work immediately after a restart with
# no re-enrollment needed.
_keystroke_service = get_keystroke_service()
for _user_id, _vectors in get_all_keystroke_profiles().items():
    if len(_vectors) >= 3:
        _keystroke_service.enroll(_user_id, _vectors)
print(f" * Keystroke models restored for: {list(get_all_keystroke_profiles().keys()) or '(none yet)'}")

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(banking_bp, url_prefix="/api")
app.register_blueprint(biometric_bp, url_prefix="/api")
app.register_blueprint(admin_bp, url_prefix="/api/admin")


@app.route("/api/health")
def health():
    return {"status": "ok", "service": "authai-backend"}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
