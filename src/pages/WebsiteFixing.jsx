import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, LayoutPanelTop, Smartphone, Bug, AlertTriangle,
  Gauge, PaintBucket, FileWarning, Plug, Globe, Braces, ClipboardCheck,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import TerminalWindow from '../components/TerminalWindow.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import ServiceBar from '../components/ServiceBar.jsx'
import Seo from '../components/Seo.jsx'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'fixing my website'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const problems = [
  { icon: LayoutPanelTop, title: 'Broken Layouts', text: 'Sections that overlap, misalign or fall apart on certain screens.' },
  { icon: Smartphone, title: 'Mobile Responsiveness Issues', text: 'Pages that don\u2019t adapt properly to phones and tablets.' },
  { icon: Bug, title: 'JavaScript Errors', text: 'Console errors that break interactivity or functionality.' },
  { icon: Braces, title: 'React Errors', text: 'Component, state or rendering issues in React-based sites.' },
  { icon: Gauge, title: 'Slow Pages', text: 'Pages that take too long to load, frustrating visitors.' },
  { icon: PaintBucket, title: 'UI Problems', text: 'Inconsistent spacing, styling or visual issues across the site.' },
  { icon: FileWarning, title: 'Broken Forms', text: 'Contact or input forms that don\u2019t submit or validate correctly.' },
  { icon: Plug, title: 'API Issues', text: 'Failed or unreliable connections to external data or services.' },
  { icon: Globe, title: 'Browser Compatibility Problems', text: 'A site that behaves differently, or breaks, across browsers.' },
  { icon: AlertTriangle, title: 'CSS Issues', text: 'Styling conflicts, overlapping rules or inconsistent appearance.' },
]

const whatWeFix = [
  { title: 'Diagnose the Root Cause', text: 'We investigate what\u2019s actually causing the issue, not just its symptoms.' },
  { title: 'Apply a Targeted Fix', text: 'We resolve the specific problem without introducing unnecessary changes.' },
  { title: 'Test Across Devices & Browsers', text: 'We confirm the fix holds up across common devices and browsers.' },
  { title: 'Document What Changed', text: 'We let you know what was fixed and why, in plain language.' },
]

const process = [
  { title: 'Website Audit', text: 'We review your website and identify the issues affecting it.' },
  { title: 'Findings & Plan', text: 'We explain what we found and propose a plan to address it.' },
  { title: 'Fixes Applied', text: 'We resolve the issues, testing as we go.' },
  { title: 'Verification & Handover', text: 'We confirm the fixes work and hand the site back to you.' },
]

const faqs = [
  {
    q: 'Can every website problem be fixed?',
    a: 'Most issues can be resolved, but not always. Some problems depend on the platform your site was built on, its underlying code quality, or third-party services outside our control. We\u2019ll always give you an honest assessment after reviewing your site, rather than promising a fix before we\u2019ve seen the issue.',
  },
  {
    q: 'Do I need to tell you what platform my website was built on?',
    a: 'Yes, it helps. Knowing whether your site uses React, WordPress, plain HTML or another platform lets us assess the issue accurately during the audit.',
  },
  {
    q: 'How long does fixing a website usually take?',
    a: 'It depends on the nature and number of issues. Simple fixes can be quick; deeper structural problems take longer. We\u2019ll give you a timeframe after the audit.',
  },
  {
    q: 'Can you fix a website that wasn\u2019t built by DigiTech?',
    a: 'Yes, we work on websites regardless of who originally built them, as long as we can access the site\u2019s code or platform.',
  },
  {
    q: 'What does website fixing cost?',
    a: 'Pricing depends on the issues found during the audit. Contact us and we\u2019ll discuss a quote based on what your website actually needs.',
  },
]

export default function WebsiteFixing() {
  return (
    <>
      <ServiceBar title="Website Fixing" />
      <Seo
        title="Website Fixing & Repair in Pakistan, from Rs 5,000 | DigiTech"
        description="Broken layouts, slow pages, bugs and mobile problems fixed on the website you already have. Website fixing from Rs 5,000."
        path="/services/website-fixing"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">Website Fixing &amp; Bug Resolution</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              Something Broken
              <br />
              <span className="text-brand-cyan">on Your Website?</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute helps businesses that already have a website but are
              facing layout, performance, functionality or compatibility problems — with a
              clear audit and a professional fix.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-website-fixing')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'Website Fixing' }} className="btn-secondary-dark">
                Fix My Website <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ console" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-red-400">Uncaught TypeError:</span>{'\n'}
<span className="text-white">Cannot read property of undefined</span>{'\n\n'}
<span className="text-ink-300/70">{'// running diagnostics...'}</span>{'\n'}
<span className="text-brand-blue">$</span> analyzing layout, console,{'\n'}
{'  '}network &amp; responsiveness{'\n'}
<span className="text-brand-cyan">✓ issue located</span>
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Common problems */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Common Problems"
          title="Does Any of This Sound Familiar?"
          description="These are some of the most common issues businesses come to us with."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {problems.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <p.icon size={22} className="text-brand-cyanDim" />
              <h3 className="mt-4 font-display text-sm font-semibold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-xs text-ink-500">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we fix */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="What We Fix" title="Our Approach to Every Fix" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeFix.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <span className="font-mono text-xs text-brand-cyan/70">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our process */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading eyebrow="Our Process" title="From Audit to Fixed" />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Request a website audit */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Request an Audit"
              title="Get a Website Audit"
              description="Tell us what's going wrong, and share your website link if you can. We'll take a look and get back to you with our findings."
            />
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-surface p-5 shadow-card">
              <ClipboardCheck size={22} className="shrink-0 text-brand-cyanDim" />
              <p className="text-sm text-ink-500">
                An audit is a review of your site to identify issues — it isn\u2019t a guarantee that
                every issue found can be fully resolved.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8 lg:col-span-3">
            <ContactForm defaultService="Website Fixing" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About Website Fixing" />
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
            Let's Get Your Website Working Properly
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us what's broken and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-website-fixing')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Website Fixing' }} className="btn-secondary-dark">
              Fix My Website <ArrowRight size={18} />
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
