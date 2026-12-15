import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Store } from 'lucide-react'

/**
 * Right under the hero: the two reasons people arrive, side by side, so a
 * student does not have to read a page written for business owners to find
 * the courses.
 */
const paths = [
  {
    icon: GraduationCap,
    eyebrow: 'I want to learn',
    title: 'Courses in AI, coding and freelancing',
    text: 'Live online classes with recordings. Start with a free demo class.',
    to: '/#courses',
    cta: 'See courses',
  },
  {
    icon: Store,
    eyebrow: 'I want it built',
    title: 'Websites, Shopify stores and software',
    text: 'Fixed price agreed up front, ready in as little as 7 days.',
    to: '/#pricing',
    cta: 'See packages',
  },
]

export default function TwoPaths() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-px mx-auto grid max-w-content grid-cols-1 md:grid-cols-2">
        {paths.map(({ icon: Icon, eyebrow, title, text, to, cta }, i) => (
          <Link
            key={to}
            to={to}
            className={`group flex items-start gap-5 py-8 transition-colors md:py-10 ${
              i === 0 ? 'border-b border-line md:border-b-0 md:border-r md:pr-10' : 'md:pl-10'
            }`}
          >
            <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-blue/15 text-brand-blueDark">
              <Icon size={22} />
            </span>
            <span className="flex flex-col">
              <span className="text-[13px] font-medium text-brand-blueDark">{eyebrow}</span>
              <span className="mt-1 font-display text-[1.25rem] font-bold leading-snug text-ink-900">{title}</span>
              <span className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{text}</span>
              <span className="mt-3 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-brand-blueDark">
                {cta}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
