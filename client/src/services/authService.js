import api from './api'

/**
 * authService centralizes every call related to login/registration and,
 * importantly, the THREE FUTURE AI MODULES. Each function below already
 * matches the request/response shape the AI team will implement:
 *
 *   POST /face-authenticate      -> { score: 0-1, status: "Verified" | "Rejected" }
 *   POST /keystroke-authenticate -> { score: 0-1, status: "Verified" | "Rejected" }
 *   POST /mouse-authenticate     -> { score: 0-1, status: "Verified" | "Rejected" }
 *
 * Right now the backend routes exist but return placeholder/dummy data
 * (see server/controllers/biometric_controller.py). No frontend changes
 * will be needed when the real models are plugged in server-side -
 * only the response VALUES change, not the shape.
 */

export async function registerUser(payload) {
  // payload: { fullName, email, mobile, username, password }
  const { data } = await api.post('/auth/register', payload)
  return data
}

export async function loginUser(payload) {
  // payload: { username, password }
  const { data } = await api.post('/auth/login', payload)
  return data
}

export async function authenticateFace(imageBase64) {
  const { data } = await api.post('/face-authenticate', { image: imageBase64 })
  return data // { score, status }
}

export async function enrollKeystroke(userId, samples) {
  // samples: array of event-lists from KeystrokeCapture (see components/KeystrokeCapture.jsx)
  const { data } = await api.post('/keystroke-enroll', { user_id: userId, samples })
  return data // { status: "enrolled", samples_used }
}

export async function authenticateKeystroke(userId, events) {
  // events: one event-list (one typing attempt) from KeystrokeCapture
  const { data } = await api.post('/keystroke-authenticate', { user_id: userId, events })
  return data // { score, status }
}

export async function authenticateMouse(mouseEvents) {
  const { data } = await api.post('/mouse-authenticate', { events: mouseEvents })
  return data // { score, status }
}

export async function getTrustScore(userId) {
  const { data } = await api.get(`/trust-score/${userId}`)
  return data // { faceScore, keystrokeScore, mouseScore, overallScore, status }
}
