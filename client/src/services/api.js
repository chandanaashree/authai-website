import axios from 'axios'

// Central axios instance. Every request in the app goes through here,
// so swapping the backend URL or adding auth headers later happens in one place.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach the session token (once real auth exists) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authai_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
