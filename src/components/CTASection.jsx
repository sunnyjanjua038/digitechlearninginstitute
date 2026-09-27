import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { waLink } from '../lib/whatsapp.js'

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel = 'Talk to DigiTech',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
  whatsappMessage = 'Hello DigiTech, I would like to talk about working with you.',
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
      <div className="container-px mx-auto max-w-4xl py-16 text-center sm:py-20">
        {eyebrow && <p className="eyebrow mb-5 justify-center !text-brand-cyan">{eyebrow}</p>}
        <h2 className="mx-auto max-w-[22ch] font-display text-[1.9rem] font-bold leading-[1.1] text-white sm:text-[2.4rem]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ink-300">{description}</p>
        )}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to={primaryTo} className="btn-primary">
            {primaryLabel}
          </Link>
          {secondaryLabel ? (
            <Link to={secondaryTo} className="btn-secondary-dark">
              {secondaryLabel}
            </Link>
          ) : (
            <a
              href={waLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark"
            >
              <MessageCircle size={17} />
              WhatsApp instead
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
