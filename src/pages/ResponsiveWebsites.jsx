import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, Smartphone, Tablet, Laptop, Monitor, Menu, Image,
  Columns3, Table, LayoutDashboard, Type, SlidersHorizontal,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import TerminalWindow from '../components/TerminalWindow.jsx'
import ServiceBar from '../components/ServiceBar.jsx'
import Seo from '../components/Seo.jsx'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'a mobile-friendly website'

const devices = [
  { icon: Smartphone, label: 'Mobile' },
  { icon: Tablet, label: 'Tablet' },
  { icon: Laptop, label: 'Laptop' },
  { icon: Monitor, label: 'Desktop' },
]

const optimizeItems = [
  { icon: Menu, title: 'Navigation', text: 'Menus that collapse cleanly on small screens and stay easy to use on large ones.' },
  { icon: Image, title: 'Images', text: 'Images that resize and load appropriately for the screen viewing them.' },
  { icon: LayoutDashboard, title: 'Cards', text: 'Card layouts that reflow from grids to stacked lists as space shrinks.' },
  { icon: SlidersHorizontal, title: 'Forms', text: 'Form fields sized and spaced for comfortable use on any device, including touch.' },
  { icon: Type, title: 'Typography', text: 'Text sizing and line spacing that stay readable from phone to desktop.' },
  { icon: Columns3, title: 'Layouts', text: 'Multi-column layouts that adapt into single columns on smaller screens.' },
  { icon: Table, title: 'Tables', text: 'Data tables that stay usable instead of breaking or overflowing on mobile.' },
  { icon: LayoutDashboard, title: 'Dashboards', text: 'Dashboard views that reorganize sensibly across different screen sizes.' },
]

const beforeAfter = [
  {
    title: 'Navigation',
    before: 'A wide horizontal menu that overflows and hides links on small screens.',
    after: 'A collapsible menu that adapts cleanly to any screen width.',
  },
  {
    title: 'Cards',
    before: 'A rigid 4-column grid that squeezes cards too narrow on mobile.',
    after: 'A grid that reflows from 4 columns down to 1, based on space available.',
  },
  {
    title: 'Tables',
    before: 'A wide data table that gets cut off and requires horizontal scrolling.',
    after: 'A table that adapts its layout so key data stays visible and usable.',
  },
]

export default function ResponsiveWebsites() {
  return (
    <>
      <ServiceBar title="Responsive Websites" />
      <Seo
        title="Mobile-Friendly Website Development in Pakistan | DigiTech"
        description="Websites built to work properly on the Android phones your customers actually use. Fast, readable and easy to tap, from Kamalia, Punjab."
        path="/services/responsive-websites"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">Responsive Website Development</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              One Website.
              <br />
              <span className="text-brand-cyan">Every Screen, Done Right.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute builds websites that provide a great experience on
              mobile, tablet, laptop and desktop — so every visitor gets a version of your
              site that actually works for them.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-responsive-websites')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'Responsive Website' }} className="btn-secondary-dark">
                Make My Website Responsive <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center gap-4">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <div className="grid w-full grid-cols-4 gap-3">
              {devices.map((d) => (
                <div
                  key={d.label}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-navy-800 py-6 animate-floatSlow"
                >
                  <d.icon size={26} className="text-brand-cyan" />
                  <span className="font-mono text-[10px] uppercase tracking-wide text-ink-300">{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Why It Matters"
          title="Why Responsive Design Matters"
          description="Most visitors won't experience your website on a desktop first. If the mobile or tablet experience is broken, many will leave before they see anything else."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
            <Smartphone size={24} className="text-brand-cyanDim" />
            <h3 className="mt-4 font-display text-base font-semibold text-navy-900">Most Traffic Is Mobile</h3>
            <p className="mt-2 text-sm text-ink-500">A large share of visitors will land on your site from a phone, not a desktop.</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
            <Monitor size={24} className="text-brand-cyanDim" />
            <h3 className="mt-4 font-display text-base font-semibold text-navy-900">One Site, Every Device</h3>
            <p className="mt-2 text-sm text-ink-500">A responsive build means one website that adapts, instead of separate versions to maintain.</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
            <LayoutDashboard size={24} className="text-brand-cyanDim" />
            <h3 className="mt-4 font-display text-base font-semibold text-navy-900">Better First Impressions</h3>
            <p className="mt-2 text-sm text-ink-500">A layout that breaks on someone's screen undermines trust before they read a word.</p>
          </div>
        </div>
      </section>

      {/* Mobile-first approach */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4 text-brand-cyan">Our Approach</p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Mobile-First Approach</h2>
            <p className="mt-5 text-base text-ink-300 sm:text-lg">
              We start designing for the smallest screen first, then build outward to tablet,
              laptop and desktop. This ensures the mobile experience — where most visitors
              land — is never an afterthought.
            </p>
            <p className="mt-4 text-base text-ink-300 sm:text-lg">
              As screens get larger, layouts expand and reorganize deliberately, rather than
              simply stretching a desktop design down to fit a phone.
            </p>
          </div>
          <TerminalWindow title="digitech ~ breakpoints.css">
            <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'/* mobile-first breakpoints */'}</span>{'\n'}
<span className="text-brand-blue">.container</span> {'{'}{'\n'}
{'  '}width: <span className="text-white">100%</span>{';'}{'\n'}
{'}'}{'\n\n'}
<span className="text-brand-blue">@media</span> (min-width: <span className="text-white">768px</span>) {'{'}{'\n'}
{'  '}<span className="text-ink-300/70">{'/* tablet layout */'}</span>{'\n'}
{'}'}{'\n\n'}
<span className="text-brand-blue">@media</span> (min-width: <span className="text-white">1024px</span>) {'{'}{'\n'}
{'  '}<span className="text-ink-300/70">{'/* laptop & desktop layout */'}</span>{'\n'}
{'}'}
            </pre>
          </TerminalWindow>
        </div>
      </section>

      {/* What we optimize */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading eyebrow="What We Optimize" title="Every Element, Tuned for Every Screen" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {optimizeItems.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                <item.icon size={22} className="text-brand-cyanDim" />
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After concept */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Before / After Concept"
          title="What Responsive Improvements Look Like"
          description="These are generic demo examples to illustrate the kind of improvements we make — not results from an actual client project."
        />
        <div className="mt-12 space-y-6">
          {beforeAfter.map((item) => (
            <div key={item.title} className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card sm:grid-cols-[140px_1fr_1fr] sm:items-center">
              <h3 className="font-display text-base font-semibold text-navy-900">{item.title}</h3>
              <div className="rounded-lg border border-red-200 bg-red-50/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wide text-red-500/80">Before (demo example)</p>
                <p className="mt-1.5 text-sm text-ink-700">{item.before}</p>
              </div>
              <div className="rounded-lg border border-brand-cyan/30 bg-brand-cyan/5 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wide text-brand-cyanDim">After (demo example)</p>
                <p className="mt-1.5 text-sm text-ink-700">{item.after}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-500">
          These examples are illustrative only and do not represent an actual client's before/after results.
        </p>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-3xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Get Started</p>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Is Your Website Struggling on Mobile?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us about your current website and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-responsive-websites')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Responsive Website' }} className="btn-secondary-dark">
              Make My Website Responsive <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
