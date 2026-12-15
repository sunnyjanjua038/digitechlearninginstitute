import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import TwoPaths from '../components/TwoPaths.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CourseCard from '../components/CourseCard.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import PricingSection from '../components/PricingSection.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import PortfolioCard from '../components/PortfolioCard.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo, { JsonLd } from '../components/Seo.jsx'
import { courses } from '../data/courses.js'
import { services } from '../data/services.js'
import { projects } from '../data/portfolio.js'
import { site, socialLinks } from '../data/site.js'
import { BUSINESS_MESSAGE, FREE_CLASS_MESSAGE, waProps } from '../lib/whatsapp.js'

const audience = [
  {
    title: 'Businesses that need something built',
    text: 'A shop website, a Shopify store, a booking page, a dashboard, stock software. If it runs in a browser, we build it and hand it over.',
    to: '/#pricing',
    cta: 'See packages & prices',
  },
  {
    title: 'Students and complete beginners',
    text: 'You have never written a line of code. Start with the fundamentals and finish with a portfolio you can show.',
    to: '/courses/software-development-fundamentals',
    cta: 'Start from zero',
  },
  {
    title: 'People who want freelance income',
    text: 'You have a skill and want to get paid for it. Learn to win clients on Upwork and Fiverr, with AI doing the slow parts.',
    to: '/courses/freelancing-with-ai',
    cta: 'See the freelancing course',
  },
]

const steps = [
  { title: 'WhatsApp us', text: 'Tell us what your business does and what you need. A voice note is fine.' },
  { title: 'Get a fixed quote', text: 'We reply with a clear price and delivery date. You agree to it before any work starts.' },
  { title: 'We build, you review', text: 'You see the site or software as it is being built and tell us what to change.' },
  { title: 'Go live + support', text: 'We put it online, connect your domain and WhatsApp, and support you free for one month.' },
]

// TODO(owner): check these answers match how you actually work
const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'A Starter Website is Rs 25,000 and a Shopify store is Rs 45,000. Custom software starts from Rs 80,000. We confirm the exact price on WhatsApp before we start, and that price does not change unless you ask for more work.',
  },
  {
    q: 'How long does it take?',
    a: 'A starter website usually takes 5 to 7 days once we have your details. A Shopify store takes 1 to 2 weeks, and custom software 3 to 6 weeks depending on what it needs to do.',
  },
  {
    q: 'What do I need to give you?',
    a: 'Your business name, logo if you have one, phone number, address and a few photos. If you do not have text for the website, we help you write it.',
  },
  {
    q: 'What happens after the free month of support?',
    a: 'Your website keeps running. If you want us to keep updating it, monthly maintenance starts from Rs 3,000, or you can pay for individual changes when you need them.',
  },
  {
    q: 'Do you only work with businesses in Kamalia?',
    a: 'No. We are based in Kamalia, but we work with businesses anywhere in Punjab and across Pakistan over WhatsApp and phone.',
  },
]

const newCourses = courses.filter((c) => c.isNew).slice(0, 4)

const featuredProjects = ['business-website', 'shopify-store', 'admin-dashboard']
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter(Boolean)

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description:
    'Websites, Shopify stores and business software for shops, clinics, schools and brands in Pakistan. Coding courses online.',
  url: `${site.url}/`,
  image: `${site.url}/og-image.png`,
  telephone: site.phoneHref,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: ['Punjab', 'Pakistan'],
  ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.url) } : {}),
}

export default function Home() {
  return (
    <>
      <Seo
        title="Business Websites & Shopify Stores in Pakistan | DigiTech, Kamalia"
        description="Websites, Shopify stores and business software for shops, clinics, schools and brands across Punjab. Fixed price up front, ready in 7 days. Plus online courses in AI web development, automation, freelancing and Shopify."
        path="/"
      />
      <JsonLd data={businessSchema} />

      <Hero />

      <TwoPaths />

      {/* Courses: new AI & freelancing courses first, with the free demo class */}
      <section id="courses" className="scroll-mt-24 border-b border-line bg-mist section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="New courses"
              title="Learn the skills people are hiring for now"
              description="AI-assisted web development, business automation, freelancing and Shopify, alongside our coding courses. Live online classes with recordings."
            />
            <Link to="/courses" className="btn-secondary shrink-0 self-start !text-sm sm:self-auto">
              All {courses.length} courses
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {newCourses.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 80}>
                <CourseCard course={c} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col gap-5 rounded-2xl bg-navy-900 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3 className="font-display text-[1.35rem] font-bold leading-snug !text-white">
                Not sure yet? Join a free demo class.
              </h3>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink-300">
                Sit in on a live class, see how we teach, and ask which course fits you. We send the date and
                class link on WhatsApp.
              </p>
            </div>
            <a {...waProps(FREE_CLASS_MESSAGE, 'free-demo-class')} className="btn-whatsapp shrink-0">
              <MessageCircle size={18} />
              Book a free demo class
            </a>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we build"
            title="Everything your business needs to get online"
            description="Business websites, Shopify stores, online shops, dashboards and custom software, built, tested and handed over. For a shop, a clinic, a school, a wholesaler, anyone."
          />
          <Link to="/services" className="btn-secondary shrink-0 self-start !text-sm sm:self-auto">
            All services
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 8).map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 80}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>

      <PricingSection />

      {/* How it works */}
      <section className="bg-navy-900 section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal>
            <SectionHeading dark eyebrow="How it works" title="From a WhatsApp message to a live website" />
          </Reveal>
          <div className="mt-12">
            <ProcessSteps steps={steps} />
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our work"
            title="See what we build, then try it"
            description="Each one is a working demo you can click through in your browser. Real client work is added as it goes live."
          />
          <Link to="/portfolio" className="btn-secondary shrink-0 self-start !text-sm sm:self-auto">
            All work
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <PortfolioCard item={p} to={`/portfolio/${p.slug}`} />
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />

      {/* FAQ */}
      <section className="border-y border-line bg-mist section-y">
        <div className="container-px mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Before you ask" title="Questions business owners ask us" />
          </Reveal>
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <SectionHeading
            eyebrow="Where you fit"
            title="Three reasons people come to DigiTech"
            description="Most people arrive in one of these situations. Each has a different starting point."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 110} className="border-t-2 border-ink-900 pt-6">
              <h3 className="font-display text-[1.3rem] font-bold leading-snug">{a.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-500">{a.text}</p>
              <Link
                to={a.to}
                className="group mt-5 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-brand-blueDark"
              >
                {a.cta}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Ready when you are"
        title="Tell us about your business and get a price today"
        description="Send a WhatsApp message with what your business does. We reply with a fixed price and a delivery date, usually the same day."
        whatsappFirst
        whatsappMessage={BUSINESS_MESSAGE}
        whatsappSource="cta-home"
        primaryLabel="Use the enquiry form"
        primaryTo="/contact"
      />
    </>
  )
}
