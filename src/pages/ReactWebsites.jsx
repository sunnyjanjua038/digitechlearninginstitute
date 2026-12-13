import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, Zap, Boxes, Smartphone, Palette, Plug, Layers,
  LayoutDashboard, Component, Rocket, Building2, School, AppWindow, Code2,
  GitBranch, Server, Cloud,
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

const SERVICE = 'a React website'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const whyReact = [
  { icon: Zap, title: 'Fast Interfaces', text: 'React updates only what needs to change, keeping interfaces feeling quick and smooth.' },
  { icon: Component, title: 'Reusable Components', text: 'Interfaces built from reusable pieces, making the product easier to extend over time.' },
  { icon: Smartphone, title: 'Responsive Layouts', text: 'Interfaces that adapt cleanly across mobile, tablet and desktop screens.' },
  { icon: Palette, title: 'Modern UI', text: 'Clean, current interface design built with today\u2019s design standards.' },
  { icon: Plug, title: 'API Integration', text: 'React applications connect smoothly with backends and third-party APIs.' },
  { icon: Layers, title: 'Scalable Architecture', text: 'A project structure that stays manageable as your application grows.' },
]

const whatWeBuild = [
  { icon: LayoutDashboard, title: 'Interactive Dashboards', text: 'Data-driven dashboards for tracking metrics, operations and activity.' },
  { icon: AppWindow, title: 'Web Applications', text: 'Full web applications with multiple views, states and user interactions.' },
  { icon: Building2, title: 'Business Platforms', text: 'React-based platforms tailored to how a specific business operates.' },
  { icon: Boxes, title: 'Component-Based Products', text: 'Products architected around clean, independent, reusable components.' },
]

const targets = [
  { icon: Rocket, label: 'Startups' },
  { icon: Building2, label: 'Businesses' },
  { icon: School, label: 'Institutes' },
  { icon: AppWindow, label: 'Web Applications' },
  { icon: Code2, label: 'Custom Projects' },
]

const stack = [
  { icon: Code2, title: 'React.js', text: 'Component-based library for building modern user interfaces.' },
  { icon: Palette, title: 'Tailwind CSS', text: 'A utility-first CSS approach for clean, consistent, responsive styling.' },
  { icon: GitBranch, title: 'React Router', text: 'Client-side routing for multi-page React applications.' },
  { icon: Plug, title: 'REST API Integration', text: 'Connecting React interfaces to backend and third-party APIs.' },
  { icon: Server, title: 'Modern JavaScript (ES6+)', text: 'Clean, current JavaScript practices throughout the codebase.' },
  { icon: Cloud, title: 'Version Control (Git)', text: 'Organized, trackable development using Git-based workflows.' },
]

const process = [
  { title: 'Requirements & Planning', text: 'We understand what the application needs to do and who will use it.' },
  { title: 'UI & Component Design', text: 'We plan the interface and break it into reusable React components.' },
  { title: 'Development', text: 'We build the application with clean, scalable, component-based code.' },
  { title: 'Testing & Launch', text: 'We test functionality across devices, then launch and hand it over.' },
]

const demoProjects = [
  { icon: 'LayoutDashboard', title: 'Admin Dashboard Demo', description: 'A demo React dashboard concept with data views and navigation.' },
  { icon: 'AppWindow', title: 'Business Web App Demo', description: 'A demo concept for a multi-view business web application.' },
  { icon: 'Boxes', title: 'Component Library Demo', description: 'A demo showing a reusable component system in action.' },
  { icon: 'School', title: 'Institute Portal Demo', description: 'A demo concept for a React-based institute or school portal.' },
]

const faqs = [
  {
    q: 'Why choose React.js instead of a regular website?',
    a: 'React is well suited to interfaces that involve interactivity, multiple views or frequent updates — like dashboards or web applications — because it keeps the interface fast and organized as it grows.',
  },
  {
    q: 'Can you connect my React application to a backend or database?',
    a: 'Yes, we build React applications with API integration in mind, so they can connect to a backend, database or third-party service.',
  },
  {
    q: 'Do you build both the frontend and backend?',
    a: 'Our core focus is React.js frontend development. Backend and full-stack needs can be discussed based on your specific project.',
  },
  {
    q: 'Will my React application work on mobile devices?',
    a: 'Yes, we build responsive layouts so your application works well across mobile, tablet and desktop.',
  },
  {
    q: 'What does a React.js project cost?',
    a: 'Pricing depends on the scope and complexity of the application. Contact us and we\u2019ll discuss a quote based on your project.',
  },
]

export default function ReactWebsites() {
  return (
    <>
      <ServiceBar title="React Websites" />
      <Seo
        title="React Website & Web App Development in Pakistan | DigiTech"
        description="Fast, modern websites and web applications built with React for businesses in Pakistan. Fixed price agreed before we start."
        path="/services/react-websites"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">React.js Website Development</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              Modern Web Apps,
              <br />
              <span className="text-brand-cyan">Built With React.js.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute builds modern web applications using React.js —
              fast interfaces, reusable components and scalable architecture for startups,
              businesses, institutes and custom projects.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-react-websites')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'React.js Website' }} className="btn-secondary-dark">
                Discuss My React Project <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ App.jsx" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'// component-based by design'}</span>{'\n'}
<span className="text-brand-blue">function</span> <span className="text-brand-cyan">App</span>() {'{'}{'\n'}
{'  '}<span className="text-brand-blue">return</span> ({'\n'}
{'    '}{'<Dashboard>'}{'\n'}
{'      '}{'<DataTable />'}{'\n'}
{'      '}{'<Charts />'}{'\n'}
{'    '}{'</Dashboard>'}{'\n'}
{'  '}){';'}{'\n'}
{'}'}
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Target */}
      <section className="border-b border-line bg-mist py-12">
        <div className="container-px mx-auto max-w-content">
          <p className="eyebrow mb-6 text-center">Built For</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {targets.map((t) => (
              <div
                key={t.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-line bg-surface px-3 py-5 text-center shadow-card"
              >
                <t.icon size={22} className="text-brand-cyanDim" />
                <span className="text-xs font-medium text-ink-700">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why React */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Why React?"
          title="Why We Build With React.js"
          description="React powers some of the most widely used interfaces on the web — for good reason."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyReact.map((f) => (
            <div key={f.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <f.icon size={24} className="text-brand-cyanDim" />
              <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we build */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="What We Build" title="React Applications for Real Business Needs" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeBuild.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <item.icon size={22} className="text-brand-cyan" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology stack */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading eyebrow="Technology Stack" title="Tools We Build With" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((s) => (
              <div key={s.title} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5">
                  <s.icon size={20} className="text-brand-cyanDim" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-500">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development process */}
      <section className="bg-navy-950 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="Development Process" title="How We Build Your React Application" />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Demo projects */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Demo Projects"
          title="React Project Concepts We Can Build"
          description="These are demo project concepts illustrating our approach, shown until real client projects are added."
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
          <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About React Development" />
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
            Have a React Project in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us what you're building and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-react-websites')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'React.js Website' }} className="btn-secondary-dark">
              Discuss My React Project <ArrowRight size={18} />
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
