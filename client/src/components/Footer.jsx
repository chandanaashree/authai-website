import { ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg text-white mb-3">
            <ShieldCheck className="w-5 h-5 text-brand-500" />
            AuthAI
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Zero-trust behavioral biometric authentication for online banking.
            A capstone project demonstrating continuous, multi-modal identity verification.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3 text-sm tracking-wide">Product</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#zero-trust" className="hover:text-white transition-colors">Zero Trust</a></li>
            <li><a href="/security" className="hover:text-white transition-colors">Security</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3 text-sm tracking-wide">Account</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/login" className="hover:text-white transition-colors">Log in</a></li>
            <li><a href="/register" className="hover:text-white transition-colors">Open account</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3 text-sm tracking-wide">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>support@authai-demo.edu</li>
            <li>Capstone Project, 2026</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        Built for academic demonstration purposes. Not a real bank.
      </div>
    </footer>
  )
}
