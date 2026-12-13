import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { courses } from '../data/courses.js'
import { site, socialLinks } from '../data/site.js'
import { waProps } from '../lib/whatsapp.js'

const BUSINESS_MESSAGE = 'Hello DigiTech, I want a website/software for my business. Please share details and price.'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-ink-300">
      <div className="container-px mx-auto max-w-content py-16">
        <div className="grid grid-cols-2 gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-ink-300/80">
              Websites, Shopify stores and business software for shops, clinics, schools and
              brands across Punjab. Coding courses too. Based in Kamalia.
            </p>
            <a
              {...waProps(BUSINESS_MESSAGE, 'footer')}
              className="btn-whatsapp mt-6 !py-2.5 !text-sm"
            >
              <MessageCircle size={16} />
              Message on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[15px] font-semibold text-white">Courses</h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {courses.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link to={`/courses/${c.slug}`} className="transition-colors hover:text-brand-cyan">
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/courses" className="font-medium text-brand-cyan transition-colors hover:text-white">
                  All courses
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-[15px] font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><Link to="/about" className="transition-colors hover:text-brand-cyan">About</Link></li>
              <li><Link to="/#pricing" className="transition-colors hover:text-brand-cyan">Prices</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-brand-cyan">Services</Link></li>
              <li><Link to="/portfolio" className="transition-colors hover:text-brand-cyan">Work</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-brand-cyan">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-display text-[15px] font-semibold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-3.5 text-[15px]">
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="mt-1 shrink-0 text-brand-blue" />
                <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-brand-cyan">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-1 shrink-0 text-brand-blue" />
                <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-brand-cyan">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-1 shrink-0 text-brand-blue" />
                <span>{site.location}</span>
              </li>
            </ul>
            {/* Only profiles that really exist are listed; empty ones never render */}
            {socialLinks.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[14px]" aria-label="DigiTech on social media">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-brand-cyan"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-ink-300/60 sm:flex-row sm:items-center">
          <p suppressHydrationWarning>© {year} {site.name}. All rights reserved.</p>
          <p>Websites, software and coding courses</p>
        </div>
      </div>
    </footer>
  )
}
