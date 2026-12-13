import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, School, Package, DollarSign, Users, UserCheck,
  ClipboardList, FileBarChart, Receipt, CalendarCheck, AlertTriangle, FileX,
  Clock,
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

const SERVICE = 'business management software'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const systems = [
  { icon: School, label: 'School Management' },
  { icon: Package, label: 'Inventory Management' },
  { icon: DollarSign, label: 'Sales Management' },
  { icon: Users, label: 'Customer Management' },
  { icon: UserCheck, label: 'Employee Management' },
  { icon: ClipboardList, label: 'Order Management' },
  { icon: FileBarChart, label: 'Reports' },
  { icon: Receipt, label: 'Billing' },
  { icon: CalendarCheck, label: 'Attendance' },
]

const problems = [
  { icon: FileX, title: 'Scattered Records', text: 'Data spread across registers, spreadsheets and memory, with no single source of truth.' },
  { icon: Clock, title: 'Time Lost to Repetition', text: 'Hours spent on manual entry, tracking and repeated paperwork.' },
  { icon: AlertTriangle, title: 'Human Error', text: 'Mistakes in manual calculations, records or tracking that are easy to make and hard to catch.' },
  { icon: FileBarChart, title: 'No Clear Reporting', text: 'Difficulty getting a clear, up-to-date picture of how the business is actually performing.' },
]

const features = [
  { title: 'Built Around Your Workflow', text: 'Software structured to match how your business actually operates, not a rigid template.' },
  { title: 'Centralized Data', text: 'One system for the records that used to live across registers and spreadsheets.' },
  { title: 'Reports You Can Act On', text: 'Clear reporting views that reflect your real operations.' },
  { title: 'Room to Grow', text: 'A structure that can expand as your business and processes evolve.' },
]

const process = [
  { title: 'Understand Your Workflow', text: 'We learn how your business actually operates day to day.' },
  { title: 'Design the System', text: 'We map your workflow into a clear software structure.' },
  { title: 'Development', text: 'We build the system, module by module, around your requirements.' },
  { title: 'Handover & Support', text: 'We deliver the system and walk you through using it.' },
]

const demoProjects = [
  { icon: 'School', title: 'School Management Demo', description: 'A demo concept for managing students, classes and attendance.' },
  { icon: 'Package', title: 'Inventory System Demo', description: 'A demo concept for tracking stock levels and inventory movement.' },
  { icon: 'Receipt', title: 'Billing System Demo', description: 'A demo concept for generating and tracking invoices and billing.' },
]

const faqs = [
  {
    q: 'Is this software built specifically for my business, or is it a template?',
    a: 'It\u2019s built specifically around your business\u2019s workflow. We start by understanding how you operate, then design the system to match — rather than adapting your business to fit a generic template.',
  },
  {
    q: 'Can the software combine multiple systems, like inventory and billing together?',
    a: 'Yes. Many businesses need several modules working together — for example, orders, inventory and billing. We design the system architecture to support the specific combination your business needs.',
  },
  {
    q: 'Do I need technical knowledge to use the software?',
    a: 'No. We design the interface to be usable by your team without technical background, and walk you through how to use it after handover.',
  },
  {
    q: 'Can the system grow if my business adds new processes later?',
    a: 'Yes, we design with a structure that allows for future additions, though larger changes may involve additional development work.',
  },
  {
    q: 'What does custom business software cost?',
    a: 'Pricing depends entirely on the scope — which modules you need and how complex your workflow is. Contact us and we\u2019ll discuss a quote based on your specific requirements.',
  },
]

export default function BusinessManagementSoftware() {
  return (
    <>
      <ServiceBar title="Business Management Software" />
      <Seo
        title="Business Management Software in Pakistan: Stock & Billing | DigiTech"
        description="Custom stock, billing, bookings and management software for shops, wholesalers and clinics in Pakistan. Starting from Rs 80,000."
        path="/services/business-management-software"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">Custom Business Management Software</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              Software Built
              <br />
              <span className="text-brand-cyan">Around How You Work.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute builds custom software according to your business's
              specific workflow — not a generic template stretched to fit. From school
              management to inventory, sales, billing and more.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-business-management-software')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'Business Management Software' }} className="btn-secondary-dark">
                Discuss My Business Software <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ workflow.config" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'// built around your business'}</span>{'\n'}
<span className="text-brand-blue">const</span> system = {'{'}{'\n'}
{'  '}modules: [<span className="text-white">"inventory"</span>, <span className="text-white">"sales"</span>,{'\n'}
{'            '}<span className="text-white">"billing"</span>, <span className="text-white">"reports"</span>]{','}{'\n'}
{'  '}customized: <span className="text-white">true</span>,{'\n'}
{'  '}template: <span className="text-white">false</span>,{'\n'}
{'}'}{';'}
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Problems with manual management */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="The Problem"
          title="Problems With Manual Management"
          description="Manual processes work — until they don't scale with the business anymore."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <p.icon size={24} className="text-brand-cyanDim" />
              <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Custom software solution + potential systems */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="The Solution" title="Custom Software, Built Around Your Business" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-9">
            {systems.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-navy-800 px-3 py-5 text-center">
                <s.icon size={20} className="text-brand-cyan" />
                <span className="text-[11px] font-medium text-ink-300">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-ink-300">
            Every business runs differently — so every system we build is customized to match
            your specific workflow, not adapted from a one-size-fits-all product.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading eyebrow="Features" title="What You Get" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                <span className="font-mono text-xs text-brand-cyanDim">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-navy-900">{f.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development process */}
      <section className="bg-navy-950 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="Development Process" title="How We Build Your System" />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Demo"
          title="System Concepts We Can Build"
          description="These are demo project concepts illustrating our approach, shown until real client systems are added."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {demoProjects.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About Custom Software" />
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
            Let's Talk About Your Workflow
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us how your business operates and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-business-management-software')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Business Management Software' }} className="btn-secondary-dark">
              Discuss My Business Software <ArrowRight size={18} />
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
