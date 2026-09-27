import * as Icons from 'lucide-react'

export default function PortfolioCard({ item }) {
  const Icon = Icons[item.icon] || Icons.Layers

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/60 hover:shadow-lift">
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-navy-900">
        {/* faint construction grid behind the icon */}
        <span
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(124,92,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(124,92,255,.55) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden="true"
        />
        <Icon size={38} className="relative text-brand-cyan transition-transform duration-500 group-hover:scale-110" />
        <span className="absolute right-3 top-3 rounded-md border border-white/15 bg-navy-950/70 px-2.5 py-1 text-[11px] font-medium text-ink-300">
          Demo concept
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-[1.15rem] font-bold">{item.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{item.description}</p>
      </div>
    </article>
  )
}
