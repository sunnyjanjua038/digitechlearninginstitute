import { useLocation } from 'react-router-dom'
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import { site } from '../data/site.js'
import { waProps } from '../lib/whatsapp.js'

export default function Contact() {
  const location = useLocation()
  const defaultService = location.state?.service || ''

  return (
    <>
      <Seo
        title="Contact DigiTech | WhatsApp +92 311 6496500, Kamalia"
        description="Message DigiTech on WhatsApp for a website, Shopify store or software price, or to ask about a course. Based in Kamalia, Punjab, Pakistan."
        path="/contact"
      />
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <h1 className="max-w-[16ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.1rem]">
            WhatsApp is the fastest way to reach us
          </h1>
          <p className="mt-6 max-w-[56ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
            Ask about a course schedule and fee, or about a website, Shopify store or
            software you need built. Messages usually get a reply the same day.
          </p>
          <div className="mt-8 animate-riseIn [animation-delay:220ms]">
            <a
              {...waProps('Hello DigiTech, I would like to ask about', 'contact')}
              className="btn-whatsapp"
            >
              <MessageCircle size={18} />
              Open WhatsApp — {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section id="contact-form" className="container-px mx-auto max-w-content section-y">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow mb-4">Or send it from here</p>
            <h2 className="font-display text-[1.8rem] font-bold leading-tight sm:text-[2.1rem]">
              Send it from here and it lands on our WhatsApp
            </h2>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-500">
              Nothing goes to an inbox and nothing opens on your phone. Press send and the
              message is delivered to us directly, while you stay on this page.
            </p>

            <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist">
                  <Phone size={19} className="text-brand-blueDark" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">Phone and WhatsApp</p>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="font-display text-[16px] font-semibold text-ink-900 transition-colors hover:text-brand-blueDark"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist">
                  <Mail size={19} className="text-brand-blueDark" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all font-display text-[16px] font-semibold text-ink-900 transition-colors hover:text-brand-blueDark"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist">
                  <MapPin size={19} className="text-brand-blueDark" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">Based in</p>
                  <p className="font-display text-[16px] font-semibold text-ink-900">{site.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist">
                  <Clock size={19} className="text-brand-blueDark" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-500">Classes</p>
                  <p className="font-display text-[16px] font-semibold text-ink-900">Online, evening batches</p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <ContactForm defaultService={defaultService} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
