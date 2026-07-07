import os
from dotenv import load_dotenv

load_dotenv()

DB_PATH = os.getenv("DB_PATH", "authai.db")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret-change-me")
JWT_EXPIRY_HOURS = 12

# Trust score decision thresholds (0-1 scale), used once biometric
# modules are connected. Kept here so the whole team tunes one place.
TRUST_THRESHOLDS = {
    "allow": 0.80,
    "otp": 0.50,
}
