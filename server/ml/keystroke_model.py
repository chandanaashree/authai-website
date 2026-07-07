"""
keystroke_model.py
===================
Server-side wrapper around the SVM approach from live_smart_auth.py's
LiveSVMAuthenticator: each enrolled user gets their own SVM, trained on
their own live enrollment samples (genuine, class 1) plus a random
background sample of CMU impostor rows (class 0). This solves the
"only 5-8 genuine samples" problem - the CMU data gives the SVM enough
negative examples to learn a real decision boundary instead of just
memorizing 8 points.

Persistence: raw enrollment feature vectors are saved to SQLite (see
services/db.py's keystroke_profiles table) so the app can retrain each
user's model at startup without needing to re-type anything. Trained
sklearn models are then kept in memory for fast scoring during the
process's lifetime (matches the pattern in live_smart_auth.py, just
moved server-side and re-triggered on boot instead of read from
enrollments.json on every run).
"""

import os
import json
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

from ml.keystroke_features import FEATURE_ORDER

CSV_PATH = os.path.join(os.path.dirname(__file__), "data", "keystroke.csv")
N_IMPOSTORS = 500       # background sample size from CMU data
RANDOM_STATE = 42
ACCEPT_THRESHOLD = 0.60   # >= this genuine-probability -> ALLOW
CHALLENGE_FLOOR = 0.40    # >= this but < accept -> CHALLENGE (OTP/face); below -> BLOCK


class KeystrokeService:
    """Singleton-style service: load once at Flask startup, keep trained
    per-user models in memory, and expose enroll()/verify()."""

    def __init__(self):
        df = pd.read_csv(CSV_PATH).dropna()
        full = df[FEATURE_ORDER].apply(pd.to_numeric, errors="coerce").fillna(0).values

        rng = np.random.RandomState(RANDOM_STATE)
        if len(full) > N_IMPOSTORS:
            idx = rng.choice(len(full), N_IMPOSTORS, replace=False)
            self.cmu_background = full[idx]
        else:
            self.cmu_background = full

        self.models = {}  # user_id -> (svc, scaler)

    def _train(self, user_id, genuine_feature_vectors):
        genuine = np.array(genuine_feature_vectors, dtype=float)
        X = np.vstack([genuine, self.cmu_background])
        y = np.array([1] * len(genuine) + [0] * len(self.cmu_background))

        scaler = StandardScaler().fit(X)
        Xs = scaler.transform(X)
        svc = SVC(kernel="rbf", C=8, gamma="scale", probability=True,
                  class_weight="balanced", random_state=RANDOM_STATE)
        svc.fit(Xs, y)
        self.models[user_id] = (svc, scaler)

    def enroll(self, user_id, genuine_feature_vectors):
        """Train (or retrain) this user's model from their enrollment samples.
        Caller is responsible for persisting genuine_feature_vectors to DB
        (see routes/biometric_routes.py) so this can be re-run on restart."""
        if len(genuine_feature_vectors) < 3:
            raise ValueError("At least 3 enrollment samples are required.")
        self._train(user_id, genuine_feature_vectors)
        return {"status": "enrolled", "samples_used": len(genuine_feature_vectors)}

    def is_enrolled(self, user_id):
        return user_id in self.models

    def verify(self, user_id, live_feature_vector):
        if user_id not in self.models:
            raise KeyError(f"No keystroke model enrolled for user '{user_id}'.")
        svc, scaler = self.models[user_id]
        x = scaler.transform([live_feature_vector])
        prob = float(svc.predict_proba(x)[:, 1][0])

        if prob >= ACCEPT_THRESHOLD:
            status = "Verified"
        elif prob >= CHALLENGE_FLOOR:
            status = "Challenge"
        else:
            status = "Rejected"

        return {"score": round(prob, 4), "status": status}


# Loaded once when the Flask app starts (see app.py) and reused across requests.
_service = None


def get_keystroke_service():
    global _service
    if _service is None:
        _service = KeystrokeService()
    return _service
