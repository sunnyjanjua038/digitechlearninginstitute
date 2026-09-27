import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

const stages = [
  {
    id: 'today',
    label: 'Now',
    title: 'Online classes and client work',
    text: 'Courses taught live online, plus websites and software built for real businesses.',
  },
  {
    id: 'growth',
    label: 'Next',
    title: 'A bigger student group and portfolio',
    text: 'More students per intake, and a published portfolio of delivered client projects.',
  },
  {
    id: 'campus',
    label: 'Then',
    title: 'A physical institute in Kamalia',
    text: 'A room, a projector and in-person classes for students who learn better face to face.',
  },
  {
    id: 'long',
    label: 'The goal',
    title: 'A place people start careers from',
    text: 'A working technology studio where students train, then take on real paid projects.',
  },
]

/**
 * A real sequence with a real direction, so the connecting line fills as you
 * read down it rather than simply sitting there as decoration.
 */
export default function VisionTimeline() {
  const ref = useRef(null)
  const [fill, setFill] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const anchor = window.innerHeight * 0.6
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
  }, [])

  return (
    <div ref={ref} className="relative pl-10 sm:pl-14">
      <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line sm:left-[23px]" aria-hidden="true" />
      <div
        className="absolute left-[15px] top-2 w-px bg-brand-blue transition-[height] duration-200 ease-out sm:left-[23px]"
        style={{ height: `calc(${Math.round(fill * 100)}% - 1rem)` }}
        aria-hidden="true"
      />

      <ol className="space-y-10">
        {stages.map((s, i) => (
          <Reveal as="li" key={s.id} delay={i * 80} className="relative">
            <span
              className="absolute -left-10 top-0.5 flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface sm:-left-14"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-brand-blue" />
            </span>
            <p className="text-[13px] font-medium text-brand-blueDark">{s.label}</p>
            <h3 className="mt-1.5 font-display text-[1.2rem] font-bold">{s.title}</h3>
            <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink-500">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
