import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, Users, Table, BarChart3, FileBarChart, Search,
  SlidersHorizontal, Lock, ShieldCheck, Smartphone, Plug, School,
  UserCheck, ClipboardList, Package, DollarSign, TrendingUp,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { site } from '../data/site.js'
import ServiceBar from '../components/ServiceBar.jsx'
import Seo from '../components/Seo.jsx'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'an admin dashboard'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const features = [
  { icon: Users, title: 'User Management', text: 'Add, edit and organize the people who use your system.' },
  { icon: Table, title: 'Data Tables', text: 'Structured tables for viewing and managing business records.' },
  { icon: BarChart3, title: 'Charts', text: 'Visual charts to make trends and numbers easier to understand.' },
  { icon: FileBarChart, title: 'Reports', text: 'Organized reports summarizing your business data.' },
  { icon: Search, title: 'Search', text: 'Quickly locate specific records within large data sets.' },
  { icon: SlidersHorizontal, title: 'Filters', text: 'Narrow down data by date, category, status and more.' },
  { icon: Lock, title: 'Authentication-Ready Architecture', text: 'Built with a structure ready for secure sign-in.' },
  { icon: ShieldCheck, title: 'Role-Based Access-Ready Architecture', text: 'Structured so different user roles can see different views.' },
  { icon: Smartphone, title: 'Responsive Design', text: 'A dashboard that works across desktop, tablet and mobile.' },
  { icon: Plug, title: 'API Integration', text: 'Connects to your data sources and backend systems.' },
]

const useCases = [
  { icon: School, label: 'School Management' },
  { icon: Package, label: 'Inventory' },
  { icon: DollarSign, label: 'Sales' },
  { icon: UserCheck, label: 'Employees' },
  { icon: ClipboardList, label: 'Orders' },
  { icon: Users, label: 'Customers' },
  { icon: TrendingUp, label: 'Business Analytics' },
]

const demoRows = [
  { name: 'Ahmed Raza', role: 'Sales Executive', status: 'Active' },
  { name: 'Sara Khan', role: 'Inventory Manager', status: 'Active' },
  { name: 'Bilal Hussain', role: 'Support Staff', status: 'On Leave' },
  { name: 'Ayesha Tariq', role: 'Accounts', status: 'Active' },
]

const demoBars = [
  { label: 'Mon', value: 40 },
  { label: 'Tue', value: 65 },
  { label: 'Wed', value: 50 },
  { label: 'Thu', value: 80 },
  { label: 'Fri', value: 60 },
  { label: 'Sat', value: 95 },
]

export default function AdminDashboards() {
  return (
    <>
      <ServiceBar title="Admin Dashboards" />
      <Seo
        title="Custom Admin Dashboard Development in Pakistan | DigiTech"
        description="Dashboards for orders, stock, staff and daily sales, built around how your business works. Custom software from Rs 80,000."
        path="/services/admin-dashboards"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-4xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Admin Dashboard Development</p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Custom Dashboards for Running Your Business
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-300 sm:text-lg">
            DigiTech Learning Institute creates custom admin dashboards for managing data,
            operations and day-to-day business activity — built around what your business
            actually needs to track.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-admin-dashboards')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Admin Dashboard' }} className="btn-secondary-dark">
              Build My Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Demo dashboard preview */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading align="center" eyebrow="Dashboard Preview" title="What a Custom Dashboard Can Look Like" />
        <div className="relative mx-auto mt-10 max-w-5xl">
          <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-md border border-brand-cyan/40 bg-navy-900 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide text-brand-cyan shadow-glow">
            Demo Preview — Dummy Data
          </span>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            <div className="flex items-center justify-between border-b border-line bg-navy-900 px-6 py-4">
              <span className="font-display text-sm font-semibold text-white">Business Dashboard</span>
              <span className="font-mono text-[10px] text-ink-300/70">demo.digitech.local</span>
            </div>
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-3">
              {[
                { label: 'Total Orders', value: '128', icon: ClipboardList },
                { label: 'Active Users', value: '54', icon: Users },
                { label: 'Monthly Revenue', value: 'PKR 0,000', icon: DollarSign },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-mist p-5">
                  <stat.icon size={20} className="text-brand-cyanDim" />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-wide text-ink-500">{stat.label}</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-navy-900">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 px-6 pb-6 lg:grid-cols-5">
              <div className="rounded-2xl border border-line bg-mist p-5 lg:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-wide text-ink-500">Weekly Activity (Demo)</p>
                <div className="mt-5 flex h-32 items-end gap-3">
                  {demoBars.map((bar) => (
                    <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-brand-blue to-brand-cyan"
                        style={{ height: `${bar.value}%` }}
                      />
                      <span className="font-mono text-[10px] text-ink-500">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-mist p-5 lg:col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-wide text-ink-500">Team (Demo)</p>
                <div className="mt-4 space-y-3">
                  {demoRows.map((row) => (
                    <div key={row.name} className="flex items-center justify-between border-b border-line pb-2 text-sm last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium text-navy-900">{row.name}</p>
                        <p className="text-xs text-ink-500">{row.role}</p>
                      </div>
                      <span
                        className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] ${
                          row.status === 'Active'
                            ? 'bg-brand-cyan/15 text-brand-cyanDim'
                            : 'bg-ink-300/20 text-ink-500'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-ink-500">
            All names, numbers and data shown above are placeholders for demonstration purposes only.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-navy-900 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading dark eyebrow="Features" title="What Your Dashboard Can Include" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <f.icon size={20} className="text-brand-cyan" />
                <h3 className="mt-4 font-display text-sm font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-xs text-ink-300">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading align="center" eyebrow="Possible Use Cases" title="Dashboards Built Around Your Operations" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {useCases.map((u) => (
              <div
                key={u.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-line bg-surface px-3 py-5 text-center shadow-card"
              >
                <u.icon size={22} className="text-brand-cyanDim" />
                <span className="text-xs font-medium text-ink-700">{u.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-3xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Get Started</p>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Need a Dashboard for Your Business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us what you need to manage or track and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-admin-dashboards')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'Admin Dashboard' }} className="btn-secondary-dark">
              Build My Dashboard <ArrowRight size={18} />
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
