import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight, ExternalLink, MousePointerClick } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import { KindBadge } from '../components/PortfolioCard.jsx'
import { projects } from '../data/portfolio.js'
import { prototypes } from '../components/prototypes/index.js'

function Thumb({ project }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`Screenshot of ${project.clientName || project.title}`}
        loading="lazy"
        width="800"
        height="352"
        className="h-44 w-full object-cover object-top"
      />
    )
  }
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
  return (
    <>
      <Seo
        title="Our work: websites, stores & software | DigiTech, Kamalia"
        description="Working demos of the business websites, Shopify stores, dashboards and booking systems we build for Pakistani businesses. Open one and try it."
        path="/portfolio"
      />
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <h1 className="max-w-[18ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.2rem]">
            See what we build, and try it yourself
          </h1>
          <p className="mt-6 max-w-[60ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
            The projects below are working demos that show what we build: open one and add
            things to a cart, sell stock or book a slot, right in your browser. Real client
            work is added here as it goes live, marked &ldquo;Client project&rdquo;.
          </p>
          <p className="mt-7 inline-flex animate-riseIn items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-[14px] text-ink-300 [animation-delay:200ms]">
            <MousePointerClick size={15} className="text-brand-cyan" />
            Cards marked &ldquo;Demo prototype&rdquo; are our own demos, not client work
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <SectionHeading
            eyebrow="What we build"
            title="What a business might need"
            description="Shops, stores, clinics, wholesalers — if it runs in a browser we can build it. Pick the closest one to what you need."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const Icon = Icons[p.icon] || Icons.Layers
            return (
              <Reveal key={p.slug} delay={(i % 2) * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-mint hover:shadow-lift">
                  <div className="relative border-b border-line">
                    <Thumb project={p} />
                    <span className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    <KindBadge kind={p.kind} className="absolute bottom-3 left-4" />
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
                    {p.clientName && <p className="mt-4 text-[13px] font-medium text-ink-500">{p.clientName}</p>}
                    <h3 className={`${p.clientName ? 'mt-1' : 'mt-4'} font-display text-[1.25rem] font-bold`}>
                      {/* The link covers the whole card */}
                      <Link to={`/portfolio/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-500">{p.tagline}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
                      <span className="font-display text-[14px] font-semibold text-brand-mintDark">
                        {p.kind === 'client' ? 'See the project' : 'Open the demo'}
                      </span>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 inline-flex items-center gap-1 font-display text-[14px] font-semibold text-brand-blueDark"
                        >
                          Visit live site <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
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
