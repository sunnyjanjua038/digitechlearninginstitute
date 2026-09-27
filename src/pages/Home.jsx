import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CourseCard from '../components/CourseCard.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import WhyChoose from '../components/WhyChoose.jsx'
import VisionTimeline from '../components/VisionTimeline.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { courses } from '../data/courses.js'
import { services } from '../data/services.js'

const audience = [
  {
    title: 'Students and complete beginners',
    text: 'You have never written a line of code. Start with the fundamentals and finish with a portfolio you can show.',
    to: '/courses/software-development-fundamentals',
    cta: 'Start from zero',
  },
  {
    title: 'People who want freelance income',
    text: 'You know some basics and want to be good enough to charge for it. Take the frontend or full stack track.',
    to: '/courses/frontend-web-development',
    cta: 'See the frontend track',
  },
  {
    title: 'Businesses that need something built',
    text: 'A shop website, a Shopify store, a booking page, a dashboard, stock software. If it runs in a browser, we build it and hand it over.',
    to: '/portfolio',
    cta: 'Try the prototypes',
  },
]

export default function Home() {
  useEffect(() => {
    document.title = 'DigiTech Learning Institute | Learn to build software'
  }, [])

  return (
    <>
      <Hero />

      {/* Who it's for */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <SectionHeading
            eyebrow="Where you fit"
            title="Three reasons people come to DigiTech"
            description="Most people arrive in one of these situations. Each has a different starting point."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 110} className="border-t-2 border-ink-900 pt-6">
              <h3 className="font-display text-[1.3rem] font-bold leading-snug">{a.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-500">{a.text}</p>
              <Link
                to={a.to}
                className="group mt-5 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-brand-blueDark"
              >
                {a.cta}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="border-y border-line bg-mist section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Courses"
              title="Nine courses, from your first tag to a deployed application"
              description="Open any course to see the full syllabus, the projects you build, and the skills you leave with."
            />
            <Link to="/courses" className="btn-secondary shrink-0 self-start !text-sm sm:self-auto">
              All courses
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 90}>
                <CourseCard course={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy-900 section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              dark
              eyebrow="For businesses"
              title="We also build the software, not only teach it"
              description="Business websites, Shopify stores, online shops, dashboards and custom software — built, tested and handed over. For a shop, a clinic, a wholesaler, anyone."
            />
            <Link to="/services" className="btn-secondary-dark shrink-0 self-start !text-sm sm:self-auto">
              All services
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 80}>
                <ServiceCard service={s} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-navy-950 section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="How we teach"
              title="What makes this different from watching tutorials"
            />
          </Reveal>
          <div className="mt-12">
            <WhyChoose />
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section-y">
        <div className="container-px mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="Where this is going"
              title="From an online institute to a room in Kamalia"
              description="DigiTech is online today. The plan is a physical campus, built out of the work we do now."
            />
          </Reveal>
          <div className="mt-12">
            <VisionTimeline />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Ready when you are"
        title="Pick a course, or tell us what you need built"
        description="Message us on WhatsApp for the schedule and fee, or send an enquiry through the form."
        primaryLabel="Browse the courses"
        primaryTo="/courses"
        whatsappMessage="Hello DigiTech, I saw your website and I have a question."
      />
    </>
  )
}
