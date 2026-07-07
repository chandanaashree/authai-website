import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

import LandingPage from './pages/LandingPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import AccountDetailsPage from './pages/AccountDetailsPage'
import TransactionsPage from './pages/TransactionsPage'
import FundTransferPage from './pages/FundTransferPage'
import BeneficiariesPage from './pages/BeneficiariesPage'
import NotificationsPage from './pages/NotificationsPage'
import SecurityPage from './pages/SecurityPage'
import AdminDashboardPage from './pages/AdminDashboardPage'

// Guards dashboard routes. Currently backed by the placeholder useAuth
// hook (localStorage) - swap for real session/JWT validation later.
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Authenticated (customer) */}
      <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
      <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
      <Route path="/account-details" element={<RequireAuth><AccountDetailsPage /></RequireAuth>} />
      <Route path="/transactions" element={<RequireAuth><TransactionsPage /></RequireAuth>} />
      <Route path="/fund-transfer" element={<RequireAuth><FundTransferPage /></RequireAuth>} />
      <Route path="/beneficiaries" element={<RequireAuth><BeneficiariesPage /></RequireAuth>} />
      <Route path="/notifications" element={<RequireAuth><NotificationsPage /></RequireAuth>} />
      <Route path="/security" element={<RequireAuth><SecurityPage /></RequireAuth>} />

      {/* Admin (no auth guard yet - add role-based check later) */}
      <Route path="/admin" element={<AdminDashboardPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
