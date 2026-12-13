import { Link } from 'react-router-dom'
import {
  ArrowRight, MessageCircle, Search, Grid3x3, ShoppingCart, CreditCard,
  Package, Settings, ClipboardList, Smartphone, Shirt, Laptop, Sparkles,
  Home as HomeIcon, Store, Rocket,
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

const SERVICE = 'an e-commerce website'

const CONTACT_PHONE_DISPLAY = site.phoneDisplay
const CONTACT_PHONE_WA = site.whatsapp
const CONTACT_EMAIL = site.email

const customers = [
  { icon: Shirt, label: 'Clothing Stores' },
  { icon: Sparkles, label: 'Fashion Businesses' },
  { icon: Laptop, label: 'Electronics Shops' },
  { icon: Sparkles, label: 'Beauty Businesses' },
  { icon: HomeIcon, label: 'Home & Lifestyle Stores' },
  { icon: Store, label: 'Local Retailers' },
  { icon: Rocket, label: 'Online Startups' },
]

const features = [
  { icon: Grid3x3, title: 'Product Catalog', text: 'An organized catalog to showcase every product you sell.' },
  { icon: Package, title: 'Product Details', text: 'Dedicated product pages with images, descriptions and options.' },
  { icon: ClipboardList, title: 'Categories', text: 'Products grouped into clear categories so customers browse with ease.' },
  { icon: Search, title: 'Search', text: 'A search feature so customers can find products quickly.' },
  { icon: ShoppingCart, title: 'Shopping Cart', text: 'A shopping cart experience for collecting items before checkout.' },
  { icon: CreditCard, title: 'Checkout-Ready Architecture', text: 'A checkout flow structured and ready to connect to a payment step.' },
  { icon: Smartphone, title: 'Responsive Design', text: 'A store that works smoothly on mobile, tablet and desktop.' },
  { icon: Settings, title: 'Admin Management', text: 'An admin-side structure for managing products, categories and content.' },
  { icon: CreditCard, title: 'Payment Integration-Ready Architecture', text: 'Built so a payment provider can be integrated when you\u2019re ready.' },
  { icon: ClipboardList, title: 'Order Management', text: 'A structure in place for tracking and managing customer orders.' },
  { icon: MessageCircle, title: 'WhatsApp Support', text: 'A direct WhatsApp option so customers can ask questions instantly.' },
]

const process = [
  { title: 'Discovery Call', text: 'We learn about your products, catalog size and how you want customers to shop.' },
  { title: 'Store Design', text: 'We design the storefront, catalog layout and checkout flow around your brand.' },
  { title: 'Development', text: 'We build the store with a responsive, checkout-ready architecture.' },
  { title: 'Launch & Handover', text: 'We test the full shopping flow, launch your store, and guide you on next steps.' },
]

const demoProjects = [
  { icon: 'Shirt', title: 'Clothing Store Demo', description: 'A demo storefront layout with categories, product grid and cart flow.' },
  { icon: 'Laptop', title: 'Electronics Store Demo', description: 'A demo concept for browsing and comparing electronics products.' },
  { icon: 'Sparkles', title: 'Beauty Store Demo', description: 'A demo layout for a beauty and cosmetics online store.' },
  { icon: 'Home', title: 'Home & Lifestyle Demo', description: 'A demo concept for a home goods and lifestyle product catalog.' },
]

const faqs = [
  {
    q: 'Can you integrate payment providers like credit cards or local payment methods?',
    a: 'We build your store with a payment integration-ready architecture, meaning the checkout flow is structured so a payment provider can be connected. We don\u2019t pre-select or guarantee a specific payment provider — that\u2019s decided based on your business and region\u2019s requirements.',
  },
  {
    q: 'Can I manage products myself after the store is built?',
    a: 'Yes. Your store is built with admin-side management in mind, so you can update products, categories and content without needing a developer for every change.',
  },
  {
    q: 'How many products can my store have?',
    a: 'The catalog structure supports stores of varying sizes. Tell us roughly how many products you expect, and we\u2019ll plan the store structure accordingly.',
  },
  {
    q: 'Will my store work well on mobile phones?',
    a: 'Yes, every store we build is fully responsive and tested across mobile, tablet and desktop screens, since most shoppers browse on mobile.',
  },
  {
    q: 'What does an e-commerce website cost?',
    a: 'Pricing depends on your catalog size, features and requirements. Contact us and we\u2019ll discuss a quote based on your specific store.',
  },
]

export default function EcommerceWebsites() {
  return (
    <>
      <ServiceBar title="E-commerce Websites" />
      <Seo
        title="Custom E-commerce Website Development in Pakistan | DigiTech"
        description="Custom online stores with product listings, cart, cash on delivery and checkout, built for Pakistani businesses without a monthly platform fee."
        path="/services/ecommerce-websites"
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow mb-5 text-brand-cyan">E-commerce Website Development</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
              Turn Your Products
              <br />
              <span className="text-brand-cyan">Into an Online Store.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-ink-300 sm:text-lg">
              DigiTech Learning Institute builds modern e-commerce websites for clothing
              stores, fashion businesses, electronics shops, beauty businesses, home &amp;
              lifestyle stores, local retailers and online startups.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a {...waProps(serviceEnquiry(SERVICE), 'service-ecommerce-websites')} className="btn-whatsapp">
                <MessageCircle size={18} /> Get a price on WhatsApp
              </a>
              <Link to="/contact" state={{ service: 'E-commerce Website' }} className="btn-secondary-dark">
                Build My Online Store <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden="true" />
            <TerminalWindow title="digitech ~ store.config" className="animate-floatSlow">
              <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'// your online store'}</span>{'\n'}
<span className="text-brand-blue">const</span> store = {'{'}{'\n'}
{'  '}catalog: <span className="text-white">"organized"</span>,{'\n'}
{'  '}cart: <span className="text-white">true</span>,{'\n'}
{'  '}checkoutReady: <span className="text-white">true</span>,{'\n'}
{'  '}responsive: <span className="text-white">true</span>,{'\n'}
{'  '}adminPanel: <span className="text-white">true</span>,{'\n'}
{'  '}whatsappSupport: <span className="text-white">true</span>,{'\n'}
{'}'}{';'}
                <span className="ml-0.5 inline-block h-4 w-2 bg-brand-cyan align-middle animate-blink" />
              </pre>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Who needs an e-commerce website */}
      <section className="border-b border-line bg-mist py-12">
        <div className="container-px mx-auto max-w-content">
          <p className="eyebrow mb-6 text-center">Who Needs an E-commerce Website?</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {customers.map((c) => (
              <div
                key={c.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-line bg-surface px-3 py-5 text-center shadow-card"
              >
                <c.icon size={22} className="text-brand-cyanDim" />
                <span className="text-xs font-medium text-ink-700">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="Features"
          title="Everything Your Online Store Needs"
          description="A complete storefront structure — from browsing to checkout-ready — built around how your customers shop."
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
      </section>

      {/* How it works */}
      <section className="bg-navy-950 py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading
            dark
            eyebrow="How It Works"
            title="From Product List to Live Store"
            description="A clear process for turning your products into a fully structured online store."
          />
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* Demo Portfolio */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-content">
          <SectionHeading
            eyebrow="Demo Portfolio"
            title="Store Concepts We Can Build"
            description="These are demo project concepts illustrating our design approach, shown until real client stores are added."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demoProjects.map((item) => (
              <PortfolioCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-px mx-auto max-w-3xl py-20 sm:py-24">
        <SectionHeading align="center" eyebrow="FAQ" title="Common Questions About Online Stores" />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-3xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Get Started</p>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Ready to Sell Online?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-300">
            Tell us about your products and we'll get back to you with next steps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a {...waProps(serviceEnquiry(SERVICE), 'service-ecommerce-websites')} className="btn-whatsapp">
              <MessageCircle size={18} /> Get a price on WhatsApp
            </a>
            <Link to="/contact" state={{ service: 'E-commerce Website' }} className="btn-secondary-dark">
              Build My Online Store <ArrowRight size={18} />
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
