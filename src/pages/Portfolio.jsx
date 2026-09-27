import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/portfolio.js'
import { prototypes } from '../components/prototypes/index.js'

function Thumb({ project }) {
  const Proto = prototypes[project.prototype]
  if (!Proto) return null

  // A real render of the prototype, scaled down and frozen, so the card shows
  // the actual thing rather than a stock illustration.
  return (
    <div className="pointer-events-none h-44 select-none overflow-hidden bg-white" aria-hidden="true">
      <div className="w-[200%] origin-top-left scale-50">
        <Proto />
      </div>
    </div>
  )
}

export default function Portfolio() {
  useEffect(() => {
    document.title = 'Work | DigiTech Learning Institute'
  }, [])

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <h1 className="max-w-[18ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.2rem]">
            Every project here has a prototype you can use
          </h1>
          <p className="mt-6 max-w-[60ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
            Screenshots prove nothing. Open any project below and you get a working version
            running in your browser — add things to a cart, sell stock, book a slot. That is
            what we build, and this is roughly how it behaves.
          </p>
          <p className="mt-7 inline-flex animate-riseIn items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-[14px] text-ink-300 [animation-delay:200ms]">
            <MousePointerClick size={15} className="text-brand-cyan" />
            These are demonstration builds, not client work
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <SectionHeading
            eyebrow="What we build"
            title="Six things a business might need"
            description="Shops, stores, clinics, wholesalers — if it runs in a browser we can build it. Pick the closest one to what you need."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const Icon = Icons[p.icon] || Icons.Layers
            return (
              <Reveal key={p.slug} delay={(i % 2) * 90}>
                <Link
                  to={`/portfolio/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-mint hover:shadow-lift"
                >
                  <div className="relative border-b border-line">
                    <Thumb project={p} />
                    <span className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-md bg-ink-900 px-3 py-1 text-[12px] font-semibold text-white">
                      <MousePointerClick size={12} />
                      Live prototype
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist transition-colors duration-300 group-hover:bg-brand-mint/20">
                        <Icon size={19} className="text-brand-mintDark" />
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-mintDark"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-[1.25rem] font-bold">{p.title}</h3>
                    <p className="mt-1.5 text-[15px] text-ink-500">{p.tagline}</p>
                    <p className="mt-auto pt-5 font-display text-[14px] font-semibold text-brand-mintDark">
                      Open the prototype
                    </p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CTASection
        eyebrow="Your project next"
        title="Tell us what your business needs and we will build it"
        description="Shop, store, clinic, wholesaler or something we have not listed. Send the details and we will quote it."
        primaryLabel="Describe your project"
        primaryTo="/contact"
        whatsappMessage="Hello DigiTech, I saw the prototypes on your website. I need something built."
      />
    </>
  )
}
