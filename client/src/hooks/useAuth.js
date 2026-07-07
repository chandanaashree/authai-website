import { useState, useCallback } from 'react'

function readStoredUser() {
  const stored = localStorage.getItem('authai_user')
  return stored ? JSON.parse(stored) : null
}

/**
 * Placeholder auth/session hook. Currently uses localStorage so the
 * dashboard is reachable during development without a real backend
 * session. Swap the internals for real JWT/session validation later -
 * every page that calls useAuth() will keep working unchanged.
 *
 * IMPORTANT: user state is initialized by READING localStorage directly
 * (not in a useEffect) so that RequireAuth's very first render already
 * knows you're logged in - otherwise there's a one-render gap right
 * after login where isAuthenticated is falsely false, which bounces you
 * straight back to /login.
 */
export function useAuth() {
  const [user, setUser] = useState(readStoredUser)

  const login = useCallback((userData) => {
    localStorage.setItem('authai_user', JSON.stringify(userData))
    localStorage.setItem('authai_token', 'placeholder-token')
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('authai_user')
    localStorage.removeItem('authai_token')
    setUser(null)
  }, [])

  return { user, isAuthenticated: !!user, login, logout }
}
