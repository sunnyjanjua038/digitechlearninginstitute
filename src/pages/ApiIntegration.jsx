import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, Plug, Globe, ArrowLeftRight, Database, Lock,
  CreditCard, Cable, Code2, MessageSquare, Truck, CloudCog, Server,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import TerminalWindow from '../components/TerminalWindow.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import { site } from '../data/site.js'
import ServiceBar from '../components/ServiceBar.jsx'
import Seo from '../components/Seo.jsx'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'an API integration'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const canIntegrate = [
  { icon: MessageSquare, title: 'Messaging & Communication Services', text: 'Connecting your website or app to messaging platforms like WhatsApp.' },
  { icon: CreditCard, title: 'Payment-Service Integration-Ready Architecture', text: 'Structuring your checkout so a payment service can be connected when ready.' },
  { icon: Truck, title: 'Delivery & Logistics Services', text: 'Connecting to shipping or delivery-related services your business relies on.' },
  { icon: Database, title: 'Data & Content Services', text: 'Pulling in data from external sources to display on your site or app.' },
  { icon: CloudCog, title: 'Business & Productivity Tools', text: 'Connecting your platform to tools your team already uses.' },
  { icon: Lock, title: 'Authentication Services', text: 'Integrating secure sign-in and account verification services.' },
]

const services = [
  { icon: Globe, title: 'Third-Party API Integration', text: 'Connecting your website or application to external services and platforms.' },
  { icon: Cable, title: 'REST APIs', text: 'Working with standard REST-based APIs, the most common way systems talk to each other.' },
  { icon: ArrowLeftRight, title: 'Frontend-Backend Integration', text: 'Making sure your interface and your backend communicate correctly and reliably.' },
  { icon: Database, title: 'Data Fetching', text: 'Retrieving and displaying data from external or internal sources.' },
  { icon: Lock, title: 'Authentication Integration', text: 'Connecting secure sign-in and identity verification systems.' },
  { icon: CreditCard, title: 'Payment-Service Integration-Ready Architecture', text: 'Preparing your checkout flow to connect with a payment service.' },
  { icon: Plug, title: 'External Service Integration', text: 'Connecting your platform with the outside tools and services it depends on.' },
  { icon: Code2, title: 'Custom API Development', text: 'Building your own API when your project needs to expose data or functionality.' },
]

const process = [
  { title: 'Understand the Need', text: 'We learn what data or service needs to be connected, and why.' },
  { title: 'Plan the Integration', text: 'We map out how the systems will communicate, securely and reliably.' },
  { title: 'Build & Connect', text: 'We implement the integration and test the data flow end-to-end.' },
  { title: 'Monitor & Support', text: 'We confirm everything works as expected and remains stable after launch.' },
]

const expertise = [
  { icon: Server, title: 'REST API Development & Consumption', text: 'Building and connecting to standard REST APIs.' },
  { icon: Code2, title: 'Modern JavaScript / React Integration', text: 'Connecting APIs cleanly into React-based frontends.' },
  { icon: Lock, title: 'Secure Data Handling', text: 'Following sound practices for handling API keys and sensitive data.' },
  { icon: Database, title: 'Working With JSON Data', text: 'Structuring and processing the data format most APIs use.' },
]

const faqs = [
  {
    q: 'What is API integration, in simple terms?',
    a: 'Think of an API as a way for two different pieces of software to talk to each other — for example, letting your website check a shipping cost from a delivery service, or pull in live data from another platform. API integration is the work of connecting those two systems so they exchange information correctly.',
  },
  {
    q: 'Do I need to understand the technical details myself?',
    a: 'No. Our job is to handle the technical side. We\u2019ll explain what\u2019s being connected and why, in plain language, so you understand what your website or app can now do.',
  },
  {
    q: 'Can you integrate a payment gateway for my website?',
    a: 'We build your checkout with a payment-service integration-ready architecture, meaning it\u2019s structured to connect with a payment provider. We don\u2019t pre-select or guarantee a specific provider, since that depends on your business, region and requirements.',
  },
  {
    q: 'Can you build a custom API for my own application?',
    a: 'Yes, custom API development is one of our services — useful when your project needs to expose its own data or functionality to another system.',
  },
  {
    q: 'What does API integration cost?',
    a: 'Pricing depends on the complexity of the integration and the number of services involved. Contact us and we\u2019ll discuss a quote based on your specific needs.',
  },
]

export default function ApiIntegration() {
  return (
    <>
      <ServiceBar title="API Integration" />
      <Seo
        title="API Integration in Pakistan: Payments, Couriers, WhatsApp | DigiTech"
        description="Connect your website or app to payment gateways, courier services, WhatsApp and other third-party services. Fixed price quoted up front."
        path="/services/api-integration"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">API Integration &amp; Development</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              Connect Your Website
              <br />
              <span className="text-brand-cyan">to the Tools It Needs.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute connects your websites and applications with APIs
              and third-party services — reliably, securely, and explained in plain language.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-api-integration')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'API Integration' }} className="btn-secondary-dark">
                Discuss API Integration <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ api.request" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-brand-blue">GET</span> <span className="text-white">/api/v1/orders</span>{'\n'}
<span className="text-ink-300/70">Authorization: Bearer ****</span>{'\n\n'}
<span className="text-ink-300/70">{'// response'}</span>{'\n'}
{'{'}{'\n'}
{'  '}<span className="text-brand-cyan">"status"</span>: <span className="text-white">"connected"</span>,{'\n'}
{'  '}<span className="text-brand-cyan">"data"</span>: [ ... ]{'\n'}
{'}'}
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* What is API integration */}
      <section className="container-px mx-auto max-w-5xl py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="In Simple Terms"
          title="What Is API Integration?"
          description="An API (Application Programming Interface) is simply a way for two pieces of software to communicate. API integration is the work of connecting your website or app to another service — so information can pass between them automatically."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surface p-6 text-center shadow-card">
            <p className="font-display text-lg font-semibold text-navy-900">Your Website</p>
            <p className="mt-2 text-sm text-ink-500">Where your customers interact.</p>
          </div>
          <div className="flex items-center justify-center">
            <ArrowLeftRight size={28} className="text-brand-cyanDim" />
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 text-center shadow-card">
            <p className="font-display text-lg font-semibold text-navy-900">External Service</p>
            <p className="mt-2 text-sm text-ink-500">Delivery, messaging, data or another platform.</p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-500">
          For example: a delivery cost that updates automatically, a WhatsApp button that
          opens a chat instantly, or live data pulled in from another platform — all made
          possible through API integration.
        </p>
      </section>

      {/* What we can integrate */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="What We Can Integrate" title="Types of Services We Connect" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {canIntegrate.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <item.icon size={22} className="text-brand-cyan" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our services */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading eyebrow="Our Services" title="What We Offer" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                <s.icon size={22} className="text-brand-cyanDim" />
                <h3 className="mt-4 font-display text-sm font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-xs text-ink-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development process */}
      <section className="bg-navy-950 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="Development Process" title="How We Handle Your Integration" />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Technical expertise */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading eyebrow="Technical Expertise" title="What We Bring to the Integration" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((e) => (
            <div key={e.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <e.icon size={22} className="text-brand-cyanDim" />
              <h3 className="mt-4 font-display text-sm font-semibold text-navy-900">{e.title}</h3>
              <p className="mt-2 text-xs text-ink-500">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About API Integration" />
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
            Need Something Connected?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us what you're trying to connect and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-api-integration')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'API Integration' }} className="btn-secondary-dark">
              Discuss API Integration <ArrowRight size={18} />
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
