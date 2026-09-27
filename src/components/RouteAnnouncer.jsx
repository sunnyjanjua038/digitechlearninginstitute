import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X, Sparkles } from 'lucide-react'
import { useEnroll } from './EnrollProvider.jsx'

/**
 * A short prompt that slides in when the visitor moves to a new page.
 *
 * The message is matched to where they just landed, which makes it useful
 * rather than nagging. It appears once per page change, auto-dismisses, and
 * stays dismissed for the rest of the session once closed by hand.
 */
const MESSAGES = [
  { match: /^\/courses\/./, text: 'Enrol today — tell us which skills you want and we will send the schedule.' },
  { match: /^\/courses/, text: 'Enrol today — nine courses, all taught online.' },
  { match: /^\/portfolio\/./, text: 'Want one like this for your business? Ask for a free quote.' },
  { match: /^\/portfolio/, text: 'Every project here is a live prototype. Try them, then tell us what you need.' },
  { match: /^\/services\/shopify/, text: 'Shopify store built and handed over, usually in two weeks.' },
  { match: /^\/services/, text: 'Websites, stores and software built to order. Get a free quote.' },
  { match: /^\/about/, text: 'Learning with us? Enrol today and join the next batch.' },
  { match: /^\/$/, text: 'Enrol today — learn to code, or get your website built.' },
]

const FALLBACK = 'Enrol today — seats are open for the next batch.'

export default function RouteAnnouncer() {
  const { pathname } = useLocation()
  const { openEnroll } = useEnroll()
  const [shown, setShown] = useState(false)
  const [text, setText] = useState(FALLBACK)
  const firstLoad = useRef(true)
  const silenced = useRef(false)
  const timer = useRef(null)

  useEffect(() => {
    // Don't greet someone the instant the site loads — only on navigation.
    if (firstLoad.current) {
      firstLoad.current = false
      return
    }
    if (silenced.current) return
    if (pathname === '/contact') return // they're already getting in touch

    const hit = MESSAGES.find((m) => m.match.test(pathname))
    setText(hit ? hit.text : FALLBACK)

    const showId = setTimeout(() => setShown(true), 550)
    timer.current = setTimeout(() => setShown(false), 11000)
    return () => {
      clearTimeout(showId)
      clearTimeout(timer.current)
      setShown(false)
    }
  }, [pathname])

  const dismiss = () => {
    silenced.current = true
    setShown(false)
  }

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 transition-all duration-500 ease-out sm:bottom-6 ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))' }}
    >
      <div
        className={`pointer-events-auto flex w-full max-w-xl items-start gap-3 rounded-2xl border border-white/10 bg-navy-950/95 px-4 py-3.5 shadow-lift backdrop-blur sm:items-center ${
          shown ? '' : 'pointer-events-none'
        }`}
      >
        <Sparkles size={18} className="mt-0.5 shrink-0 text-brand-blue sm:mt-0" />
        <p className="min-w-0 flex-1 text-[14.5px] leading-snug text-ink-300">
          {text}{' '}
          <button
            type="button"
            onClick={() => { setShown(false); openEnroll() }}
            className="font-semibold text-brand-cyan underline underline-offset-4 transition-colors hover:text-white"
          >
            Fill the form
          </button>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="-mr-1 shrink-0 rounded-lg p-1 text-ink-300/60 transition-colors hover:text-white"
        >
          <X size={17} />
        </button>
      </div>
    </div>
  )
}
