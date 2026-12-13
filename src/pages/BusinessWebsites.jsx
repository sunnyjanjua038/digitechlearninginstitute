import { Link } from 'react-router-dom'
import {
  ArrowRight, TrendingUp, Users, Clock, ShieldCheck,
  Smartphone, Palette, MessageCircle, MapPin, Search, Zap, Settings, Mail as MailIcon,
  School, GraduationCap, UtensilsCrossed, Store, Building2, Rocket, Briefcase, Home as HomeIcon,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import TerminalWindow from '../components/TerminalWindow.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import PortfolioCard from '../components/PortfolioCard.jsx'
import { site } from '../data/site.js'
import ServiceBar from '../components/ServiceBar.jsx'
import Seo from '../components/Seo.jsx'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'a business website'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const businessTypes = [
  { icon: Store, label: 'Local Businesses' },
  { icon: School, label: 'Schools' },
  { icon: GraduationCap, label: 'Academies' },
  { icon: UtensilsCrossed, label: 'Restaurants' },
  { icon: Building2, label: 'Shops' },
  { icon: HomeIcon, label: 'Real Estate' },
  { icon: Rocket, label: 'Startups' },
  { icon: Briefcase, label: 'Professional Services' },
]

const whyPoints = [
  {
    icon: TrendingUp,
    title: 'Be Found by More Customers',
    text: 'Most people search online before visiting or buying. Without a website, that search often ends with a competitor.',
  },
  {
    icon: ShieldCheck,
    title: 'Build Trust Instantly',
    text: 'A professional website signals credibility. It tells visitors your business is real, active and worth contacting.',
  },
  {
    icon: Clock,
    title: 'Available 24/7',
    text: 'A website works even when your shop or office is closed — answering questions and taking inquiries around the clock.',
  },
  {
    icon: Users,
    title: 'Reach Beyond Your Local Area',
    text: 'A website removes geographic limits, letting new customers discover and reach your business from anywhere.',
  },
]

const provides = [
  {
    title: 'Custom-Designed Website',
    text: 'A website designed around your business, not a generic reused template — reflecting how you actually operate.',
  },
  {
    title: 'Content Structuring',
    text: 'We help organize your services, offerings or menu into clear, easy-to-navigate sections.',
  },
  {
    title: 'Contact & Location Setup',
    text: 'Contact forms, WhatsApp, and Google Maps integration so customers can reach or find you easily.',
  },
  {
    title: 'Launch-Ready Delivery',
    text: 'A fully built, responsive website ready to go live, with guidance on how to keep it updated.',
  },
]

const features = [
  { icon: Smartphone, title: 'Responsive Design', text: 'Looks and works correctly on every screen size, automatically.' },
  { icon: Palette, title: 'Modern UI', text: 'Clean, current design that reflects a professional, trustworthy brand.' },
  { icon: Smartphone, title: 'Mobile Optimization', text: 'Built mobile-first, since most visitors will browse from a phone.' },
  { icon: MailIcon, title: 'Contact Forms', text: 'A simple way for visitors to reach you directly from the website.' },
  { icon: MessageCircle, title: 'WhatsApp Integration', text: 'A direct WhatsApp button so customers can message you instantly.' },
  { icon: MapPin, title: 'Google Maps Integration', text: 'An embedded map so customers can find your location with ease.' },
  { icon: Search, title: 'SEO-Friendly Structure', text: 'Built with clean, semantic structure to help your site be found on search engines.' },
  { icon: Zap, title: 'Fast Loading', text: 'Optimized performance so pages load quickly and visitors don\u2019t bounce.' },
  { icon: Settings, title: 'Easy Maintenance', text: 'Clean, organized code that stays simple to update as your business grows.' },
]

const process = [
  { title: 'Discovery Call', text: 'We learn about your business, your customers, and what the website needs to achieve.' },
  { title: 'Design & Structure', text: 'We plan the layout and design direction around your brand and content.' },
  { title: 'Development', text: 'We build the website using modern, responsive, SEO-friendly code.' },
  { title: 'Launch & Handover', text: 'We test everything, launch the site, and walk you through how to maintain it.' },
]

const demoProjects = [
  { icon: 'Building2', title: 'Local Business Website', description: 'A demo layout for a service-based local business — clear offerings, contact section and map.' },
  { icon: 'School', title: 'School / Academy Website', description: 'A demo concept for an educational institute — programs, admissions info and contact details.' },
  { icon: 'UtensilsCrossed', title: 'Restaurant Website', description: 'A demo layout showcasing a menu, location and easy WhatsApp ordering contact.' },
  { icon: 'Home', title: 'Real Estate Website', description: 'A demo concept for listing properties with images, details and inquiry forms.' },
]

const faqs = [
  {
    q: 'How long does a business website take to build?',
    a: 'Timelines depend on the size and complexity of the website and how quickly content is provided. We\u2019ll give you a clear timeline after our discovery call.',
  },
  {
    q: 'Do I need to provide my own content and images?',
    a: 'You\u2019re welcome to provide your own text and images, or we can help you structure and organize what you have. We do not generate fake content, reviews or statistics for your business.',
  },
  {
    q: 'Will my website work on mobile phones?',
    a: 'Yes. Every website we build is fully responsive and tested across mobile, tablet and desktop screens.',
  },
  {
    q: 'Can you add WhatsApp and Google Maps to my website?',
    a: 'Yes, both are available as part of our standard feature set for business websites, alongside contact forms.',
  },
  {
    q: 'What does a business website cost?',
    a: 'Pricing depends on your specific requirements and the scope of the project. Contact us and we\u2019ll discuss a quote based on your needs.',
  },
  {
    q: 'Can you fix or improve my existing website instead?',
    a: 'Yes, we also offer website fixing and improvement services. Reach out and let us know what you\u2019re working with.',
  },
]

export default function BusinessWebsites() {
  return (
    <>
      <ServiceBar title="Business Websites" />
      <Seo
        title="Business Website Design in Pakistan, from Rs 25,000 | DigiTech"
        description="Professional websites for shops, clinics, schools, academies and restaurants in Punjab. Mobile-friendly, WhatsApp button, Google Maps. Ready in 5–7 days."
        path="/services/business-websites"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">Business Website Development</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              A Website Your Business
              <br />
              <span className="text-brand-cyan">Can Actually Grow On.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute designs and builds modern, professional websites for
              local businesses, schools, academies, restaurants, shops, real estate businesses,
              startups and professional services.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-business-websites')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'Business Website' }} className="btn-secondary-dark">
                Request a Business Website <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ business-site.config" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'// what your business gets'}</span>{'\n'}
<span className="text-brand-blue">const</span> website = {'{'}{'\n'}
{'  '}responsive: <span className="text-white">true</span>,{'\n'}
{'  '}contactForm: <span className="text-white">true</span>,{'\n'}
{'  '}whatsapp: <span className="text-white">true</span>,{'\n'}
{'  '}googleMaps: <span className="text-white">true</span>,{'\n'}
{'  '}seoFriendly: <span className="text-white">true</span>,{'\n'}
{'  '}loadSpeed: <span className="text-white">"fast"</span>,{'\n'}
{'}'}{';'}
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Who we build for */}
      <section className="border-b border-line bg-mist py-12">
        <div className="container-px mx-auto max-w-content">
          <p className="eyebrow mb-6 text-center">Websites Built For</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {businessTypes.map((b) => (
              <div
                key={b.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-line bg-surface px-3 py-5 text-center shadow-card"
              >
                <b.icon size={22} className="text-brand-cyanDim" />
                <span className="text-xs font-medium text-ink-700">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why businesses need a website */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Why It Matters"
          title="Why Businesses Need a Website"
          description="A website isn't just a digital brochure — it's how modern customers find, evaluate and choose who to do business with."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyPoints.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <p.icon size={24} className="text-brand-cyanDim" />
              <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we provide */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading
            dark
            eyebrow="What We Provide"
            title="Everything Needed to Launch Your Business Online"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {provides.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <span className="font-mono text-xs text-brand-cyan/70">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading
            eyebrow="Features"
            title="Built With Everything a Modern Business Website Needs"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5">
                  <f.icon size={20} className="text-brand-cyanDim" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-500">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development process */}
      <section className="bg-navy-950 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading
            dark
            eyebrow="How It Works"
            title="Our Development Process"
            description="A clear, straightforward process from first conversation to launch."
          />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Demo portfolio */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Demo Portfolio"
          title="Examples of What We Build"
          description="These are demo project concepts illustrating our design approach, shown until real client projects are added."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {demoProjects.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About Business Websites" />
          <div className="mt-12">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-3xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Get Started</p>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Ready to Get Your Business Online?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us about your business and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-business-websites')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Business Website' }} className="btn-secondary-dark">
              Request a Business Website <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-2 border-t border-white/10 pt-8 text-sm text-ink-300 sm:flex-row sm:justify-center sm:gap-6">
            <a href={`tel:+${CONTACT_PHONE_WA}`} className="hover:text-brand-cyan transition-colors">
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-cyan transition-colors break-all">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
