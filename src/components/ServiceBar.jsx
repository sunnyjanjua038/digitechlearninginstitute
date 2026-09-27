import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

/**
 * Sits above the hero on every service landing page.
 *
 * "Back" uses browser history when the visitor arrived from inside the site,
 * and falls back to the services index when they landed here directly (from
 * a Google result or a shared WhatsApp link), so the button is never a dead end.
 */
export default function ServiceBar({ title }) {
  const navigate = useNavigate()

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1)
    else navigate('/services')
  }

  return (
    <div className="border-b border-white/10 bg-navy-950">
      <div className="container-px mx-auto flex max-w-content items-center justify-between gap-4 py-3.5">
        <button
          type="button"
          onClick={goBack}
          className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink-300 transition-colors hover:text-brand-cyan"
        >
          <ArrowLeft size={17} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[14px]">
          <Link to="/services" className="shrink-0 text-ink-300 transition-colors hover:text-brand-cyan">
            Services
          </Link>
          <ChevronRight size={14} className="shrink-0 text-ink-300/40" aria-hidden="true" />
          <span className="truncate text-white" aria-current="page">{title}</span>
        </nav>
      </div>
    </div>
  )
}
