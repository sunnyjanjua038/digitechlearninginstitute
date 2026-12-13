import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { waProps, courseEnquiry, BUSINESS_MESSAGE } from '../lib/whatsapp.js'
import { getCourse } from '../data/courses.js'

const COURSES_MESSAGE =
  "Hello DigiTech, I'd like to know about your courses — schedule, fee and how to join."

/** Course pages get a course enquiry; everywhere else is a business enquiry. */
function messageFor(pathname) {
  const match = pathname.match(/^\/courses(?:\/([^/]+))?/)
  if (!match) return BUSINESS_MESSAGE
  const course = match[1] && getCourse(match[1])
  return course ? courseEnquiry(course.title) : COURSES_MESSAGE
}

/**
 * Floating WhatsApp button. It stays quiet until the visitor has scrolled
 * a little, then expands to a labelled pill on wider screens.
 */
export default function WhatsAppButton() {
  const [shown, setShown] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 260)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      {...waProps(messageFor(pathname), 'floating')}
      aria-label="Message DigiTech Learning Institute on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#1F8F4E] py-3 pl-3 pr-3 text-white shadow-lift transition-all duration-300 hover:bg-[#177A41] sm:pr-5 ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/40 animate-pulseRing" aria-hidden="true" />
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1s-.8 1-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5v-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.3Z" />
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
        </svg>
      </span>
      <span className="hidden font-display text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  )
}
