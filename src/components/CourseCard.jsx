import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import LevelMeter from './LevelMeter.jsx'

/**
 * The whole card is one link to /courses/:slug — tapping anywhere on it
 * opens the full course page, which matters most on a phone.
 */
export default function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/60 hover:shadow-lift focus-visible:-translate-y-1"
    >
      {/* Left rule grows to full height on hover — the card "opening up" */}
      <span
        className="absolute left-0 top-0 h-0 w-[3px] bg-brand-blue transition-all duration-500 ease-out group-hover:h-full group-focus-visible:h-full"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <LevelMeter rank={course.levelRank} label={course.level} />
          {course.isNew && (
            <span className="rounded-full bg-brand-blue px-2 py-0.5 text-[11.5px] font-semibold text-[#1A1206]">
              New
            </span>
          )}
        </div>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blueDark"
        />
      </div>

      <h3 className="mt-4 font-display text-[1.35rem] font-bold leading-tight">{course.title}</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-500">{course.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {course.learn.slice(0, 3).map((item) => (
          <li
            key={item}
            className="rounded-full bg-mist px-3 py-1 text-[12.5px] text-ink-700 transition-colors duration-300 group-hover:bg-brand-blue/15"
          >
            {item}
          </li>
        ))}
        {course.learn.length > 3 && (
          <li className="rounded-full px-1 py-1 text-[12.5px] text-ink-500">
            +{course.learn.length - 3} more
          </li>
        )}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <span className="flex items-center gap-1.5 text-[13px] text-ink-500">
          <Clock size={14} />
          {course.duration}
        </span>
        <span className="font-display text-[14px] font-semibold text-brand-blueDark">
          View course
        </span>
      </div>
    </Link>
  )
}
