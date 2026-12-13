import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { useEnroll } from './EnrollProvider.jsx'
import { waProps, BUSINESS_MESSAGE } from '../lib/whatsapp.js'

// `hash` links (Prices) scroll to a section on the homepage, so they are never
// shown as the active page.
const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/#pricing', label: 'Prices', hash: true },
  { to: '/portfolio', label: 'Work' },
  { to: '/courses', label: 'Courses' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { openEnroll } = useEnroll()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 10)
      setProgress(max > 0 ? Math.min(1, y / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname])

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 bg-navy-900 transition-shadow duration-300 ${
        scrolled ? 'shadow-glow' : ''
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <nav
        className={`container-px mx-auto flex max-w-content items-center justify-between transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        aria-label="Primary"
      >
        <Link to="/" aria-label="DigiTech Learning Institute, home">
          <Logo variant="dark" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                aria-current={l.hash ? false : 'page'}
                className={({ isActive }) =>
                  `relative block rounded-md px-3 py-2 text-[15px] font-medium transition-colors duration-200 xl:px-4 ${
                    isActive && !l.hash ? 'text-white' : 'text-ink-300 hover:text-white'
                  }`
                }
              >
                {({ isActive: active }) => {
                  const isActive = active && !l.hash
                  return (
                  <>
                    {l.label}
                    <span
                      className={`absolute inset-x-4 bottom-0 h-0.5 origin-left rounded-full bg-brand-blue transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                  )
                }}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <a {...waProps(BUSINESS_MESSAGE, 'navbar')} className="btn-whatsapp !px-5 !py-2.5 !text-sm">
            <MessageCircle size={15} />
            Get a price
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
        <button
          className="-mr-2 rounded-lg p-2 text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        </div>
      </nav>

      {/* Reading progress — a thin rule that fills as you move down the page */}
      <div className="relative h-px w-full bg-white/10">
        <div
          className="h-full bg-brand-blue transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
          aria-hidden="true"
        />
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-navy-900 transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-px mx-auto flex max-w-content flex-col gap-1 pb-6 pt-2">
          {links.map((l, i) => (
            <li
              key={l.to}
              style={{ transitionDelay: open ? `${60 + i * 35}ms` : '0ms' }}
              className={`transition-all duration-300 ${
                open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
              }`}
            >
              <NavLink
                to={l.to}
                end={l.to === '/'}
                aria-current={l.hash ? false : 'page'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3.5 text-[17px] font-medium transition-colors ${
                    isActive && !l.hash ? 'bg-white/[0.07] text-brand-cyan' : 'text-ink-300'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="mt-3">
            <a {...waProps(BUSINESS_MESSAGE, 'navbar')} className="btn-whatsapp w-full">
              <MessageCircle size={17} />
              Get a price on WhatsApp
            </a>
          </li>
          <li className="mt-2">
            <button
              type="button"
              onClick={() => { setOpen(false); openEnroll() }}
              className="btn-secondary-dark w-full"
            >
              <Sparkles size={17} />
              Enrol in a course
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
