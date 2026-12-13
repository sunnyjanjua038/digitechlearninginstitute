import { Check, Clock, MessageCircle } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { packages, addOns } from '../data/pricing.js'
import { waProps, packageEnquiry } from '../lib/whatsapp.js'

/**
 * Fixed-price packages. Rendered on the homepage and the Services page;
 * `id="pricing"` is what the navbar's Prices link scrolls to.
 */
export default function PricingSection({ className = '' }) {
  return (
    <section id="pricing" className={`scroll-mt-24 border-y border-line bg-mist section-y ${className}`}>
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <SectionHeading
            eyebrow="Packages & prices"
            title="Clear prices, agreed before we start"
            description="Pick the package closest to what you need. Message us on WhatsApp and we will confirm the final price before any work begins. No hidden charges."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl border bg-surface p-6 sm:p-7 ${
                  p.popular ? 'border-brand-blue shadow-lift ring-1 ring-brand-blue' : 'border-line'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-brand-blue px-3 py-1 font-display text-[12px] font-bold text-[#1A1206]">
                    Most popular
                  </span>
                )}

                <h3 className="font-display text-[1.3rem] font-bold">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{p.summary}</p>

                {p.pricePrefix && <p className="mt-5 text-[14px] font-medium text-ink-500">{p.pricePrefix}</p>}
                <p className={`${p.pricePrefix ? 'mt-1' : 'mt-5'} font-display text-[1.9rem] font-extrabold leading-none`}>
                  {p.price}
                </p>
                <p className="mt-1.5 text-[13px] text-ink-500">{p.priceNote}</p>

                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-ink-700">
                      <Check size={17} className="mt-0.5 shrink-0 text-brand-mintDark" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 flex items-center gap-1.5 text-[14px] text-ink-500">
                  <Clock size={15} />
                  Delivery: {p.delivery}
                </p>

                <a
                  {...waProps(
                    packageEnquiry(p.name, [p.pricePrefix, p.price].filter(Boolean).join(' ')),
                    `pricing-${p.slug}`,
                  )}
                  className="btn-whatsapp mt-6 w-full"
                >
                  <MessageCircle size={17} />
                  Ask about this package
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-[15px] leading-relaxed text-ink-500">
          {addOns.join(' · ')}
        </p>
      </div>
    </section>
  )
}
