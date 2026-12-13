import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import * as Icons from 'lucide-react'
import {
  ArrowLeft, ChevronRight, Check, Clock, MessageCircle, MousePointerClick, ArrowUpRight, ExternalLink,
} from 'lucide-react'
import DeviceFrame from '../components/DeviceFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import CTASection from '../components/CTASection.jsx'
import Seo from '../components/Seo.jsx'
import { KindBadge } from '../components/PortfolioCard.jsx'
import { projects, getProject } from '../data/portfolio.js'
import { prototypes } from '../components/prototypes/index.js'
import { waProps } from '../lib/whatsapp.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = getProject(slug)
  // Bumping this remounts the prototype, resetting it to its starting state.
  const [run, setRun] = useState(0)

  useEffect(() => setRun(0), [slug])

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1)
    else navigate('/portfolio')
  }

  if (!project) {
    return (
      <section className="container-px mx-auto max-w-3xl py-28 text-center">
        <Seo title="Project not found | DigiTech" description="That project is not here. See all our work." path="/portfolio" noindex />
        <h1 className="font-display text-3xl font-bold">No project at that address</h1>
        <Link to="/portfolio" className="btn-primary mt-8">See all the prototypes</Link>
      </section>
    )
  }

  const Proto = prototypes[project.prototype]
  const Icon = Icons[project.icon] || Icons.Layers
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  const isClient = project.kind === 'client'
  const seoTitle = isClient
    ? `${project.title}${project.clientName ? ` for ${project.clientName}` : ''} | DigiTech`
    : `${project.title} demo | DigiTech, Kamalia`

  return (
    <>
      <Seo title={seoTitle} description={project.summary} path={`/portfolio/${project.slug}`} />
      {/* Back bar */}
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
            <Link to="/portfolio" className="shrink-0 text-ink-300 transition-colors hover:text-brand-cyan">
              Work
            </Link>
            <ChevronRight size={14} className="shrink-0 text-ink-300/40" aria-hidden="true" />
            <span className="truncate text-white" aria-current="page">{project.title}</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content py-14 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06]">
              <Icon size={21} className="text-brand-mint" />
            </span>
            <KindBadge kind={project.kind} />
          </div>
          {project.clientName && (
            <p className="mt-5 text-[15px] font-medium text-ink-300">{project.clientName}</p>
          )}
          <h1 className="mt-5 max-w-[16ch] animate-riseIn font-display text-[2.2rem] font-extrabold leading-[1.04] text-white sm:text-[2.9rem]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[60ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms]">
            {project.summary}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-ink-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} className="text-brand-mint" />
              Typical build: {project.buildTime}
            </span>
            <Link
              to={project.service.to}
              className="inline-flex items-center gap-1.5 text-brand-cyan transition-colors hover:text-white"
            >
              {project.service.label}
              <ArrowUpRight size={14} />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-brand-mint transition-colors hover:text-white"
              >
                Visit live site
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* The prototype */}
      <section className="container-px mx-auto max-w-5xl py-12 sm:py-16">
        {Proto && project.tryIt && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-brand-mint/40 bg-brand-mint/10 px-4 py-3.5">
            <MousePointerClick size={18} className="mt-0.5 shrink-0 text-brand-mintDark" />
            <p className="text-[15px] leading-relaxed text-ink-700">
              <span className="font-semibold">Try it: </span>{project.tryIt}
            </p>
          </div>
        )}

        {Proto ? (
          <DeviceFrame url={project.url} onReset={() => setRun((r) => r + 1)}>
            <Proto key={run} />
          </DeviceFrame>
        ) : project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`Screenshot of ${project.clientName || project.title}`}
            width="1600"
            height="1000"
            className="w-full rounded-2xl border border-line shadow-lift"
          />
        ) : null}
      </section>

      {/* What's inside */}
      <section className="border-y border-line bg-mist section-y">
        <div className="container-px mx-auto max-w-5xl">
          <Reveal>
            <p className="eyebrow mb-4">Under the hood</p>
            <h2 className="font-display text-[1.7rem] font-bold leading-tight sm:text-[2.1rem]">
              What is actually built into this
            </h2>
          </Reveal>
          <ul className="mt-9 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {project.features.map((f, i) => (
              <Reveal as="li" key={f} delay={i * 70} className="flex gap-3 border-t border-line pt-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint/25">
                  <Check size={13} className="text-brand-mintDark" strokeWidth={3} />
                </span>
                <span className="text-[16px] leading-relaxed text-ink-700">{f}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={120} className="mt-10">
            <a
              {...waProps(
                `Hello DigiTech, I saw the ${project.title} ${isClient ? 'project' : 'demo'} on your website. I need something like this. Please share the price.`,
                `project-${project.slug}`,
              )}
              className="btn-whatsapp"
            >
              <MessageCircle size={17} />
              Ask for something like this
            </a>
          </Reveal>
        </div>
      </section>

      {/* Other prototypes */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <h2 className="font-display text-[1.5rem] font-bold">Other prototypes</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {others.map((o, i) => {
            const OtherIcon = Icons[o.icon] || Icons.Layers
            return (
              <Reveal key={o.slug} delay={i * 80}>
                <Link
                  to={`/portfolio/${o.slug}`}
                  className="group flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:border-brand-mint hover:shadow-lift"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist">
                    <OtherIcon size={17} className="text-brand-mintDark" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-bold">{o.title}</span>
                    <span className="mt-1 block text-[13.5px] text-ink-500">{o.tagline}</span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CTASection
        eyebrow="Build yours"
        title="We can build this for your business"
        description="Send us what you sell or what you manage. We will tell you which of these fits and what it costs."
        primaryLabel="Send the details"
        primaryTo="/contact"
        whatsappMessage={`Hello DigiTech, I want something like the ${project.title} ${isClient ? 'project' : 'demo'}. Please share the price.`}
        whatsappSource={`project-${project.slug}`}
      />
    </>
  )
}
