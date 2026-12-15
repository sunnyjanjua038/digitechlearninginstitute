import { useMemo, useState } from 'react'
import CourseCard from '../components/CourseCard.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import { courses } from '../data/courses.js'

const filters = [
  { id: 'all', label: 'All courses', test: () => true },
  { id: 'new', label: 'New: AI & freelancing', test: (c) => c.isNew },
  { id: 'start', label: 'Start here', test: (c) => c.levelRank === 1 },
  { id: 'build', label: 'Build on it', test: (c) => c.levelRank === 2 },
  { id: 'deep', label: 'Go deep', test: (c) => c.levelRank === 3 },
]

export default function Courses() {
  const [active, setActive] = useState('all')

  const filter = filters.find((f) => f.id === active) || filters[0]
  const visible = useMemo(() => courses.filter(filter.test), [filter])

  return (
    <>
      <Seo
        title="Online AI, Freelancing & Coding Courses in Pakistan | DigiTech"
        description="Live online courses from Kamalia: AI-powered web development, AI automation for business, freelancing on Upwork and Fiverr, Shopify, HTML & CSS, JavaScript, React, full stack, Flutter, C#/.NET, SQL and Git. Every course ends with projects you built."
        path="/courses"
      />
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <h1 className="max-w-[17ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.2rem]">
            Courses that end with something you built
          </h1>
          <p className="mt-6 max-w-[58ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
            Every course below is taught live online with recordings, practice work between
            classes, and feedback on what you submit. Open any course to read the full syllabus.
          </p>

          <dl className="mt-10 flex animate-riseIn flex-wrap gap-x-12 gap-y-5 [animation-delay:220ms]">
            <div>
              <dt className="text-[14px] text-ink-300">Courses</dt>
              <dd className="mt-1 font-display text-[1.7rem] font-bold text-white">{courses.length}</dd>
            </div>
            <div>
              <dt className="text-[14px] text-ink-300">Shortest</dt>
              <dd className="mt-1 font-display text-[1.7rem] font-bold text-white">3 weeks</dd>
            </div>
            <div>
              <dt className="text-[14px] text-ink-300">Longest</dt>
              <dd className="mt-1 font-display text-[1.7rem] font-bold text-white">20 weeks</dd>
            </div>
            <div>
              <dt className="text-[14px] text-ink-300">Where</dt>
              <dd className="mt-1 font-display text-[1.7rem] font-bold text-white">Online</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container-px mx-auto max-w-content py-12 sm:py-16">
        {/* Filter by how far along you are */}
        <div className="mask-fade-x-mobile -mx-5 overflow-x-auto px-5 sm:mx-0 sm:overflow-visible sm:px-0">
          <div
            className="flex w-max gap-2 sm:w-auto"
            role="group"
            aria-label="Filter courses by level"
          >
            {filters.map((f) => {
              const isActive = f.id === active
              const count = courses.filter(f.test).length
              return (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-md border px-4 py-2 text-[15px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'border-ink-900 bg-ink-900 text-paper'
                      : 'border-line bg-surface text-ink-700 hover:border-ink-900/40'
                  }`}
                >
                  {f.label}
                  <span className={`ml-2 text-[13px] ${isActive ? 'text-paper/60' : 'text-ink-500'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div key={active} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c, i) => (
            <div
              key={c.slug}
              className="animate-riseIn"
              style={{ animationDelay: `${(i % 6) * 60}ms` }}
            >
              <CourseCard course={c} />
            </div>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-16 text-center text-ink-500">
            Nothing at that level yet. Try another filter.
          </p>
        )}

        <Reveal className="mt-16 rounded-2xl border border-line bg-surface p-7 sm:p-9">
          <h2 className="font-display text-[1.4rem] font-bold">Not sure where to start?</h2>
          <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-ink-500">
            If you have never coded, begin with Software Development Fundamentals or HTML &amp; CSS.
            If you can already build a static page, JavaScript is the next step. If you want the
            fastest route to paid work, take the Frontend Web Development track.
          </p>
        </Reveal>
      </section>

      <CTASection
        eyebrow="Questions first"
        title="Tell us your situation and we will point you at the right course"
        description="Send a message with what you already know and what you want to do. We will suggest a starting point."
        primaryLabel="Send an enquiry"
        primaryTo="/contact"
        whatsappMessage="Hello DigiTech, I am not sure which course suits me. Can you help me choose?"
        whatsappSource="course-index"
      />
    </>
  )
}
