/**
 * A small editor-style panel used to show real code alongside copy.
 * The chrome is deliberately plain — no glow, no gradient — so the code
 * inside is the thing you look at.
 */
export default function TerminalWindow({ title = 'digitech — editor', children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0A0C10] shadow-lift ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-blue/80" />
        <span className="ml-3 truncate font-mono text-[11px] text-ink-300/70">{title}</span>
      </div>
      <div className="relative p-5 font-mono text-[13px] leading-relaxed text-ink-300 sm:p-6 sm:text-sm">
        {children}
      </div>
    </div>
  )
}
