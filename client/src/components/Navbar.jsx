import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Menu, X } from 'lucide-react'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#about', label: 'About' },
  { href: '#zero-trust', label: 'Zero Trust' },
  { href: '#contact', label: 'Contact' },
]

// Public navbar shown on the landing page and other marketing pages.
export default function Navbar() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b transition-shadow duration-300 ${
        scrolled ? 'border-slate-200 shadow-sm' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl text-navy-900">
          <ShieldCheck className="w-6 h-6 text-brand-600" strokeWidth={2.2} />
          AuthAI
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-navy-700">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link-underline hover:text-brand-600 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="btn-secondary !px-4 !py-2 text-sm">
            Log in
          </button>
          <button onClick={() => navigate('/register')} className="btn-primary !px-4 !py-2 text-sm">
            Open account
          </button>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-navy-700"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-5 space-y-4 animate-fade-in-up">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-navy-700"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <button onClick={() => navigate('/login')} className="btn-secondary flex-1 !py-2 text-sm">Log in</button>
            <button onClick={() => navigate('/register')} className="btn-primary flex-1 !py-2 text-sm">Open account</button>
          </div>
        </div>
      )}
    </nav>
  )
}
