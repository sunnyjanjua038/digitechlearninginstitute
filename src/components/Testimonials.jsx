import { Quote, ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { testimonials } from '../data/testimonials.js'

/**
 * Renders nothing until there is at least one real testimonial in
 * src/data/testimonials.js.
 */
export default function Testimonials({ items = testimonials }) {
  if (!items || items.length === 0) return null

  return (
    <section className="container-px mx-auto max-w-content section-y">
      <Reveal>
        <SectionHeading eyebrow="In their words" title="What clients and students say" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal key={`${t.name}-${i}`} delay={(i % 3) * 90} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <Quote size={22} className="text-brand-blueDark" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-ink-700">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="font-display text-[15px] font-bold">{t.name}</p>
                <p className="mt-0.5 text-[14px] text-ink-500">
                  {[t.business, t.city].filter(Boolean).join(', ')}
                  {t.type === 'student' ? ' · Student' : ''}
                </p>
                {t.link && (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-brand-blueDark"
                  >
                    View <ArrowUpRight size={14} />
                  </a>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
