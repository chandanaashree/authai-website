import { useState } from 'react'
import { Menu, ShieldCheck } from 'lucide-react'
import Sidebar from '../components/Sidebar'

// Wraps every authenticated page (Dashboard, Profile, Transactions, etc).
// Desktop: fixed sidebar. Mobile: top bar + off-canvas drawer.
export default function DashboardLayout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile off-canvas drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-navy-950/60" onClick={() => setDrawerOpen(false)} />
          <div className="relative animate-fade-in-up">
            <Sidebar isMobile onClose={() => setDrawerOpen(false)} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-navy-900">
            <ShieldCheck className="w-5 h-5 text-brand-600" /> AuthAI
          </div>
          <button onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="p-2 text-navy-700">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <main className="p-5 md:p-8 max-w-[1400px]">{children}</main>
      </div>
    </div>
  )
}
