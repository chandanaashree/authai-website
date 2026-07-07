# AuthAI Banking Website

A full-stack banking web app (React + Tailwind + Flask + MongoDB) built with
placeholders reserved for three future AI biometric modules — Face,
Keystroke, and Mouse Dynamics — that fuse into a live Trust Score.

**Nothing AI-related is implemented yet.** Every biometric endpoint returns
fixed dummy data in the exact shape the real models will return, so the
whole app is clickable and demoable today, and the AI team can plug in
real logic later without touching the frontend.

---

## Folder Structure

```
authai-website/
├── client/                        # React + Vite + Tailwind
│   └── src/
│       ├── components/            # Navbar, Sidebar, Card, StatusBadge,
│       │                          # TrustScorePanel, SpendingChart
│       ├── pages/                 # One file per route (see Navigation Flow)
│       ├── layouts/                # PublicLayout (marketing/auth),
│       │                          # DashboardLayout (authenticated)
│       ├── services/               # api.js (axios), authService.js
│       │                          #   <- future AI endpoints called from here
│       └── hooks/                  # useAuth.js (placeholder session)
│
└── server/                        # Flask + MongoDB
    ├── routes/                    # Thin route definitions per concern
    ├── controllers/                # Business logic
    │   └── biometric_controller.py #  <- AI placeholders live here
    ├── models/                     # MongoDB collection wrappers
    ├── middleware/                 # auth_middleware.py (JWT, placeholder)
    └── services/                   # db.py (Mongo connection)
```

---

## Running It

**Backend (Flask):**
```bash
cd server
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
cp .env.example .env           # then edit if needed
python app.py                  # runs on http://localhost:5000
```
You'll need a MongoDB instance running (locally, or a free MongoDB Atlas
cluster — set `MONGO_URI` in `.env` accordingly). Registration/login will
fail with a connection error until Mongo is reachable; every other route
(banking, biometric, admin) uses dummy data and works without Mongo.

**Frontend (React):**
```bash
cd client
npm install
npm run dev                    # runs on http://localhost:5173
```

---

## Navigation Flow

```
/                (Landing)
├── /register    (Registration form + biometric enrollment placeholders)
├── /login       (Login form + biometric status indicators, placeholder auth)
└── /dashboard   (after "login") ──┬── /profile
                                    ├── /account-details
                                    ├── /transactions
                                    ├── /fund-transfer
                                    ├── /beneficiaries
                                    ├── /notifications
                                    └── /security

/admin           (separate portal, no customer sidebar)
```

Login currently uses a placeholder `useAuth()` hook (localStorage) — any
username/password combination that matches a registered Mongo user logs
you in and redirects straight to `/dashboard`. Real biometric gating (face
→ keystroke → trust score → allow/OTP/deny) replaces this later without
changing the page structure.

---

## API Flow (current state — all placeholder except register/login)

| Endpoint | Method | Status |
|---|---|---|
| `/api/auth/register` | POST | **Real** — writes to MongoDB `users` collection |
| `/api/auth/login` | POST | **Real** — verifies password, issues JWT |
| `/api/dashboard-summary/<user_id>` | GET | Dummy balance data |
| `/api/transactions/<user_id>` | GET | Dummy transaction list |
| `/api/transfer` | POST | Writes a transaction, no trust-score gate yet |
| `/api/face-authenticate` | POST | **Dummy** — always `{score: 0.91, status: "Verified"}` |
| `/api/keystroke-authenticate` | POST | **Dummy** — always `{score: 0.87, status: "Verified"}` |
| `/api/mouse-authenticate` | POST | **Dummy** — always `{score: 0.89, status: "Verified"}` |
| `/api/trust-score/<user_id>` | GET | **Dummy** — fixed fusion of the three scores above |
| `/api/admin/users`, `/fraud-alerts`, `/auth-logs` | GET | Dummy admin data |

---

## Where Each Future AI Module Connects

1. **Face Recognition**
   - Backend: replace the body of `authenticate_face()` in
     `server/controllers/biometric_controller.py` with a real embedding
     comparison. (A working DeepFace-based reference implementation
     already exists in the separate `auth-service/` Flask microservice
     from the earlier design pass — you can port that logic in directly,
     or call that microservice from this route instead of reimplementing it.)
   - Frontend: `RegisterPage.jsx`'s "Face Enrollment" placeholder becomes a
     webcam capture component; `LoginPage.jsx`'s "Face Authentication:
     Pending" badge becomes a real `StatusBadge` driven by
     `authService.authenticateFace()`'s response.

2. **Keystroke Dynamics**
   - Backend: replace `authenticate_keystroke()` with a real dwell/flight-time
     classifier (SVM/Random Forest, as in the design doc).
   - Frontend: capture `keydown`/`keyup` timestamps on the fixed-phrase
     input during registration and login, pass them to
     `authService.authenticateKeystroke()`.

3. **Mouse Dynamics**
   - Backend: replace `authenticate_mouse()` with a real Isolation Forest
     anomaly score, likely also streaming continuously during dashboard use
     (not just at login).
   - Frontend: attach a `mousemove` listener in `DashboardLayout.jsx` that
     throttles and forwards events to `authService.authenticateMouse()`.

4. **Trust Fusion Engine**
   - Backend: replace the fixed weighted-sum in `get_trust_score()` with
     real fused scores from the three modules above; enforce
     `TRUST_THRESHOLDS` (in `server/config.py`) to gate login and
     high-value transfers (see the `isHighValue` check already stubbed
     into `FundTransferPage.jsx`).
   - Frontend: `TrustScorePanel.jsx` already accepts `faceScore`,
     `keystrokeScore`, `mouseScore`, `overallScore`, and `status` as props
     with placeholder defaults — pass real values from
     `authService.getTrustScore()` once available, and the rings, colors,
     and badge update automatically. No redesign needed.

---

## Design Notes

Theme: navy/white professional banking palette with a single blue accent
(`brand-600`, `#1B4FD8`), glassmorphism cards, `Sora` for display
type, `Inter` for body text, and `JetBrains Mono` for account numbers and
trust scores (numeric data reads as more precise/technical in mono).
The Trust Score panel — three animated rings feeding one overall score —
is the one recurring "signature" element, reused on both the landing page
hero and the dashboard, since it's the product's core differentiator.
