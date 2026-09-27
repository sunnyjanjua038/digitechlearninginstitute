import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'

export default function ServiceCard({ service, dark = false }) {
  const Icon = Icons[service.icon] || Icons.Code2
  const to = service.landingPath || '/services'

  return (
    <Link
      to={to}
      className={`group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? 'border border-white/10 bg-white/[0.04] hover:border-brand-blue/50 hover:bg-white/[0.07]'
          : 'border border-line bg-surface hover:border-brand-blue/60 hover:shadow-lift'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
            dark ? 'bg-white/[0.07] group-hover:bg-brand-blue/20' : 'bg-mist group-hover:bg-brand-blue/20'
          }`}
        >
          <Icon size={20} className={dark ? 'text-brand-cyan' : 'text-brand-blueDark'} />
        </span>
        <ArrowUpRight
          size={18}
          className={`shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            dark ? 'text-white/30 group-hover:text-brand-cyan' : 'text-ink-300 group-hover:text-brand-blueDark'
          }`}
        />
      </div>

      <h3 className={`mt-5 font-display text-[1.15rem] font-bold leading-snug ${dark ? 'text-white' : ''}`}>
        {service.title}
      </h3>
      <p className={`mt-2.5 text-[15px] leading-relaxed ${dark ? 'text-ink-300' : 'text-ink-500'}`}>
        {service.description}
      </p>
    </Link>
  )
}
