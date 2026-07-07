import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, User, CreditCard, ArrowLeftRight, Send,
  Users, Bell, ShieldCheck, LogOut, X
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/account-details', label: 'Account Details', icon: CreditCard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/fund-transfer', label: 'Fund Transfer', icon: Send },
  { to: '/beneficiaries', label: 'Beneficiaries', icon: Users },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/security', label: 'Security', icon: ShieldCheck },
]

// Sidebar used across every authenticated (dashboard) page.
// `onNavigate` closes the mobile off-canvas drawer after a link is tapped.
export default function Sidebar({ onNavigate, onClose, isMobile = false }) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className={`${isMobile ? 'w-72' : 'w-64'} shrink-0 bg-navy-950 text-slate-300 min-h-screen flex flex-col`}>
      <div className="px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-bold text-lg text-white">
          <ShieldCheck className="w-6 h-6 text-brand-500" />
          AuthAI
        </div>
        {isMobile && (
          <button onClick={onClose} aria-label="Close menu" className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white hover:translate-x-0.5'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}
