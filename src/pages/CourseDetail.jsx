import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowUpRight, Check, Clock, MessageCircle,
  MonitorPlay, Wrench, Hammer, ListChecks,
} from 'lucide-react'
import { courses, getCourse } from '../data/courses.js'
import LevelMeter from '../components/LevelMeter.jsx'
import Seo, { JsonLd } from '../components/Seo.jsx'
import { site } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import { waProps, courseEnquiry } from '../lib/whatsapp.js'

function NotFoundCourse() {
  return (
    <section className="container-px mx-auto max-w-3xl py-28 text-center">
      <Seo title="Course not found | DigiTech" description="We don't have a course at that address. See all DigiTech courses." path="/courses" noindex />
      <h1 className="font-display text-3xl font-bold">We don&rsquo;t have a course at that address</h1>
      <p className="mt-4 text-ink-500">
        It may have been renamed. The full list is below.
      </p>
      <Link to="/courses" className="btn-primary mt-8">
        Browse all courses
      </Link>
    </section>
  )
}

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourse(slug)

  const spineRef = useRef(null)
  const [fill, setFill] = useState(0)

  // The syllabus spine fills as you read down it, so you can see how far
  // through the course outline you are.
  useEffect(() => {
    if (!course) return
    const onScroll = () => {
      const el = spineRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const anchor = window.innerHeight * 0.58
      const passed = Math.min(Math.max(anchor - rect.top, 0), rect.height)
      setFill(rect.height ? passed / rect.height : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [course])

  if (!course) return <NotFoundCourse />

  const next = (course.nextUp || []).map(getCourse).filter(Boolean)
  const totalTopics = course.modules.reduce((sum, m) => sum + m.topics.length, 0)
  const wa = waProps(courseEnquiry(course.title), `course-${course.slug}`)
  const weeks = Number.parseInt(course.duration, 10) || null // "6 weeks" -> 6
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    url: `${site.url}/courses/${course.slug}`,
    educationalLevel: course.level,
    inLanguage: 'en',
    provider: {
      '@type': 'Organization',
      name: site.name,
      url: `${site.url}/`,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      ...(weeks ? { courseSchedule: { '@type': 'Schedule', repeatFrequency: 'Weekly', repeatCount: weeks } } : {}),
    },
  }

  return (
    <>
      <Seo
        title={`${course.title} Course Online (${course.level}) | DigiTech, Pakistan`}
        description={`${course.description} ${course.duration}, taught live online with recordings.`}
        path={`/courses/${course.slug}`}
      />
      <JsonLd data={courseSchema} />
      {/* Header */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <Link
            to="/courses"
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink-300 transition-colors hover:text-brand-cyan"
          >
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
            All courses
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <div>
              <h1 className="max-w-[16ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.1rem]">
                {course.title}
              </h1>
              <p className="mt-6 max-w-[58ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
                {course.intro}
              </p>

              <div className="mt-8 flex animate-riseIn flex-col gap-3 [animation-delay:220ms] sm:flex-row">
                <a {...wa} className="btn-primary">
                  <MessageCircle size={17} />
                  Ask about this course
                </a>
                <Link to="/contact" state={{ service: course.title }} className="btn-secondary-dark">
                  Request the schedule
                </Link>
                {course.demo && (
                  <Link to={course.demo.to} className="btn-secondary-dark">
                    {course.demo.label}
                  </Link>
                )}
              </div>
            </div>

            {/* Facts panel */}
            <dl className="animate-riseIn divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] px-6 [animation-delay:180ms]">
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[14px] text-ink-300">Level</dt>
                <dd><LevelMeter rank={course.levelRank} label={course.level} dark /></dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[14px] text-ink-300">Length</dt>
                <dd className="flex items-center gap-1.5 font-display text-[15px] font-semibold text-white">
                  <Clock size={15} className="text-brand-blue" />
                  {course.duration}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[14px] text-ink-300">Format</dt>
                <dd className="flex items-center gap-1.5 text-right font-display text-[15px] font-semibold text-white">
                  <MonitorPlay size={15} className="shrink-0 text-brand-blue" />
                  {course.format}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[14px] text-ink-300">Covered</dt>
                <dd className="font-display text-[15px] font-semibold text-white">
                  {course.modules.length} modules, {totalTopics} topics
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <p className="eyebrow mb-4">What this course gives you</p>
          <h2 className="max-w-[20ch] font-display text-[1.9rem] font-bold leading-[1.12] sm:text-[2.3rem]">
            Skills you will have when you finish
          </h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
          {course.outcomes.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 70} className="flex gap-3.5 border-t border-line pt-5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/20">
                <Check size={14} className="text-brand-blueDark" strokeWidth={3} />
              </span>
              <span className="text-[16px] leading-relaxed text-ink-700">{item}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Syllabus */}
      <section className="bg-mist section-y">
        <div className="container-px mx-auto max-w-5xl">
          <Reveal>
            <p className="eyebrow mb-4">Week by week</p>
            <h2 className="font-display text-[1.9rem] font-bold leading-[1.12] sm:text-[2.3rem]">
              The syllabus
            </h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-500">
              Each module runs over live online classes with recordings, practice work between
              sessions, and feedback on what you submit.
            </p>
          </Reveal>

          <div ref={spineRef} className="relative mt-12 pl-10 sm:pl-14">
            {/* Spine: the track, and the marigold line that fills as you scroll */}
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line sm:left-[23px]" aria-hidden="true" />
            <div
              className="absolute left-[15px] top-2 w-px bg-brand-blue transition-[height] duration-200 ease-out sm:left-[23px]"
              style={{ height: `calc(${Math.round(fill * 100)}% - 1rem)` }}
              aria-hidden="true"
            />

            <ol className="space-y-9">
              {course.modules.map((mod, i) => (
                <Reveal as="li" key={mod.title} delay={40} className="relative">
                  <span
                    className="absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-[12px] font-semibold text-ink-700 sm:-left-14"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-[1.2rem] font-bold">{mod.title}</h3>
                  <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5 text-[15px] text-ink-500">
                        <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-blue" aria-hidden="true" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Projects, tools, requirements */}
      <section className="container-px mx-auto max-w-content section-y">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <Reveal className="rounded-2xl border border-line bg-surface p-7">
            <Hammer size={22} className="text-brand-blueDark" />
            <h3 className="mt-4 font-display text-[1.2rem] font-bold">What you will build</h3>
            <ul className="mt-4 space-y-2.5">
              {course.projects.map((p) => (
                <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-500">
                  <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-brand-blue" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={90} className="rounded-2xl border border-line bg-surface p-7">
            <Wrench size={22} className="text-brand-blueDark" />
            <h3 className="mt-4 font-display text-[1.2rem] font-bold">Tools you will use</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {course.tools.map((t) => (
                <li key={t} className="rounded-md bg-mist px-3 py-1.5 font-mono text-[12.5px] text-ink-700">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={180} className="rounded-2xl border border-line bg-surface p-7">
            <ListChecks size={22} className="text-brand-blueDark" />
            <h3 className="mt-4 font-display text-[1.2rem] font-bold">Before you start</h3>
            <ul className="mt-4 space-y-2.5">
              {course.requirements.map((r) => (
                <li key={r} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-500">
                  <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-brand-blue" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Where it leads */}
      {next.length > 0 && (
        <section className="container-px mx-auto max-w-content pb-16 sm:pb-20">
          <Reveal>
            <div className="rule mb-10" />
            <h2 className="font-display text-[1.5rem] font-bold">Good next step after this</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {next.map((n, i) => (
              <Reveal key={n.slug} delay={i * 90}>
                <Link
                  to={`/courses/${n.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-brand-blue/60 hover:shadow-lift"
                >
                  <span>
                    <span className="block font-display text-[1.1rem] font-bold">{n.title}</span>
                    <span className="mt-1 block text-[14px] text-ink-500">{n.level}, {n.duration}</span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blueDark"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Enrol */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-4xl py-16 text-center sm:py-20">
          <h2 className="font-display text-[1.9rem] font-bold text-white sm:text-[2.4rem]">
            Join the next {course.title} group
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-[17px] text-ink-300">
            Message us on WhatsApp for the current schedule, fee and starting date. We usually
            reply the same day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a {...wa} className="btn-primary">
              <MessageCircle size={17} />
              Message on WhatsApp
            </a>
            <Link to="/contact" state={{ service: course.title }} className="btn-secondary-dark">
              Use the enquiry form
            </Link>
          </div>
          <p className="mt-8 text-[14px] text-ink-300/70">
            All {courses.length} courses are taught online
          </p>
        </div>
      </section>
    </>
  )
}
