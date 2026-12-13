import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

/** "Demo prototype" or "Client project". Anything without kind: 'client' is a demo. */
export function KindBadge({ kind, className = '' }) {
  const client = kind === 'client'
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11.5px] font-semibold ${
        client ? 'bg-brand-mint text-navy-950' : 'border border-white/15 bg-navy-950/80 text-ink-300'
      } ${className}`}
    >
      {client ? 'Client project' : 'Demo prototype'}
    </span>
  )
}

/**
 * `to` makes the whole card open that page; a `liveUrl` link stays clickable
 * on top of it.
 */
export default function PortfolioCard({ item, to }) {
  const Icon = Icons[item.icon] || Icons.Layers
  const text = item.description || item.tagline

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/60 hover:shadow-lift">
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-navy-900">
        {item.screenshot ? (
          <img
            src={item.screenshot}
            alt={`Screenshot of ${item.clientName || item.title}`}
            loading="lazy"
            width="640"
            height="320"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <>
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
          </>
        )}
        <KindBadge kind={item.kind} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {item.clientName && <p className="text-[13px] font-medium text-ink-500">{item.clientName}</p>}
        <h3 className="font-display text-[1.15rem] font-bold">
          {to ? (
            <Link to={to} className="after:absolute after:inset-0 after:content-['']">
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h3>
        {text && <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{text}</p>}
        {(to || item.liveUrl) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
            {to && (
              <span className="inline-flex items-center gap-1 font-display text-[14px] font-semibold text-brand-blueDark">
                View <ArrowUpRight size={15} />
              </span>
            )}
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1 font-display text-[14px] font-semibold text-brand-mintDark"
              >
                Visit live site <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
