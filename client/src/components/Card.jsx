// Generic glassmorphism card used across dashboard pages.
// Pass `hoverable` for cards that link/navigate somewhere, to signal interactivity.
export default function Card({ title, icon: Icon, children, className = '', hoverable = false }) {
  return (
    <div className={`glass-card p-6 ${hoverable ? 'glass-card-hover' : ''} ${className}`}>
      {(title || Icon) && (
        <div className="flex items-center gap-2 mb-4">
          {Icon && <Icon className="w-5 h-5 text-brand-600" />}
          {title && <h3 className="font-display font-semibold text-navy-900">{title}</h3>}
        </div>
      )}
      {children}
    </div>
  )
}
