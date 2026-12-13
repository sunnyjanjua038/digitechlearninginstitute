import { Link } from 'react-router-dom'
import {
  ShoppingBag, CreditCard, Truck, Palette, Search, Smartphone,
  Package, BarChart3, Plug, MessageCircle, Mail, Phone,
} from 'lucide-react'
import ServiceBar from '../components/ServiceBar.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import { site } from '../data/site.js'
import { waProps, serviceEnquiry } from '../lib/whatsapp.js'

const SERVICE = 'a Shopify store'

const includes = [
  { icon: Palette, title: 'Theme built to your brand', text: 'Colours, logo, fonts and layout set up so the store looks like yours, not a demo.' },
  { icon: Package, title: 'Products loaded properly', text: 'Titles, images, variants, sizes, colours and stock counts entered and organised into collections.' },
  { icon: CreditCard, title: 'Payments connected', text: 'Card payments, cash on delivery and local gateways configured and tested with a real order.' },
  { icon: Truck, title: 'Shipping and delivery', text: 'Delivery zones, charges and courier options set up for the cities you actually ship to.' },
  { icon: Smartphone, title: 'Checked on phones first', text: 'Most of your customers will buy from a phone, so that is where we test before anything else.' },
  { icon: Search, title: 'Findable on Google', text: 'Page titles, descriptions and product data set up so your store can be found by search.' },
  { icon: BarChart3, title: 'Reports you can read', text: 'A walkthrough of where to see orders, best sellers and what is running out of stock.' },
  { icon: Plug, title: 'Apps and integrations', text: 'WhatsApp ordering, reviews, abandoned cart recovery and anything else you need plugged in.' },
]

const suits = [
  'Clothing and fashion brands',
  'Cosmetics and skincare',
  'Electronics and accessories',
  'Home and kitchen goods',
  'Handmade and craft sellers',
  'Anyone currently selling only through Instagram or WhatsApp',
]

const process = [
  { title: 'We talk', text: 'What you sell, who buys it, how you deliver, and whether you already have a Shopify account.' },
  { title: 'Store setup', text: 'Theme installed and styled, navigation and pages built, policies and legal pages written.' },
  { title: 'Products and payments', text: 'Catalogue loaded, payment and shipping configured, then a full test order placed end to end.' },
  { title: 'Handover', text: 'You get the logins and a walkthrough recording so you can add products yourself afterwards.' },
]

const faqs = [
  {
    q: 'Do I need a Shopify account before contacting you?',
    a: 'No. We can set one up with you, or work inside an account you already have. Shopify charges its own monthly subscription directly to you — that is separate from what we charge to build the store.',
  },
  {
    q: 'Can you move my Instagram or WhatsApp business onto Shopify?',
    a: 'Yes, and that is the most common request. We take your existing product photos and price list and turn them into a proper catalogue with stock counts, variants and checkout.',
  },
  {
    q: 'Will I be able to add new products myself?',
    a: 'Yes. Shopify is built for that, and we record a walkthrough of your specific store so adding a product, changing a price or running a sale is something you can do without calling us.',
  },
  {
    q: 'Can customers pay cash on delivery?',
    a: 'Yes. Cash on delivery is set up as standard because it is still how a large share of Pakistani customers prefer to pay. Card and online payment options can run alongside it.',
  },
  {
    q: 'What if I want a custom store instead of Shopify?',
    a: 'We build those too — see our E-commerce Websites service. Shopify is faster to launch and easier to manage yourself; a custom build gives you more control and no platform subscription. We will tell you honestly which one fits your situation.',
  },
]

export default function ShopifyStores() {
  return (
    <>
      <ServiceBar title="Shopify Stores" />
      <Seo
        title="Shopify Store Development in Pakistan, from Rs 45,000 | DigiTech"
        description="Complete Shopify stores for clothing, cosmetics and product brands: theme, products uploaded, cash on delivery, shipping set up. Ready in 1–2 weeks."
        path="/services/shopify-stores"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-content section-y">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow mb-5 !text-brand-cyan">Shopify store development</p>
              <h1 className="max-w-[16ch] animate-riseIn font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-[3.2rem]">
                A store that takes orders while you sleep
              </h1>
              <p className="mt-6 max-w-[56ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:120ms] sm:text-lg">
                If you are selling through Instagram DMs and WhatsApp screenshots, you are losing
                orders every night. We build the whole Shopify store — theme, products, payments,
                delivery — and hand you the keys.
              </p>
              <div className="mt-8 flex animate-riseIn flex-col gap-3 [animation-delay:220ms] sm:flex-row">
                <a {...waProps(serviceEnquiry(SERVICE), 'service-shopify-stores')} className="btn-whatsapp">
                  <MessageCircle size={17} />
                  Get a price on WhatsApp
                </a>
                <Link to="/portfolio/shopify-store" className="btn-secondary-dark">
                  See a working prototype
                </Link>
              </div>
            </div>

            <ul className="grid animate-riseIn grid-cols-2 gap-3 [animation-delay:180ms]">
              {['Theme setup', 'Product upload', 'Payments', 'Delivery zones', 'Mobile checkout', 'Staff training'].map((x) => (
                <li
                  key={x}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[15px] text-ink-300"
                >
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="container-px mx-auto max-w-content section-y">
        <Reveal>
          <SectionHeading
            eyebrow="What you get"
            title="Everything needed to take a real order"
            description="Not just a theme installed. A store that is stocked, tested and ready for a customer to buy from today."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {includes.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 80} className="border-t-2 border-ink-900 pt-5">
              <f.icon size={20} className="text-brand-mintDark" />
              <h3 className="mt-4 font-display text-[1.05rem] font-bold">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Who it suits */}
      <section className="border-y border-line bg-mist section-y">
        <div className="container-px mx-auto max-w-content">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <SectionHeading
                eyebrow="Who this is for"
                title="If you sell a physical product, this fits"
                description="Shopify suits sellers who want to launch quickly and manage the store themselves afterwards."
              />
            </Reveal>
            <Reveal delay={120}>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {suits.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-[15px] text-ink-700"
                  >
                    <ShoppingBag size={16} className="mt-0.5 shrink-0 text-brand-mintDark" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy-900 section-y">
        <div className="container-px mx-auto max-w-content">
          <Reveal>
            <SectionHeading dark eyebrow="How it runs" title="Four steps from first message to first order" />
          </Reveal>
          <div className="mt-12">
            <ProcessSteps steps={process} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-px mx-auto max-w-3xl section-y">
        <Reveal>
          <SectionHeading eyebrow="Before you ask" title="Questions we get every week" />
        </Reveal>
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>

        <Reveal className="mt-12 rounded-2xl border border-line bg-surface p-7">
          <h3 className="font-display text-[1.2rem] font-bold">Talk to us directly</h3>
          <ul className="mt-5 space-y-3.5 text-[15px]">
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-brand-blueDark" />
              <a href={`tel:${site.phoneHref}`} className="text-ink-700 hover:text-brand-blueDark">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-brand-blueDark" />
              <a href={`mailto:${site.email}`} className="break-all text-ink-700 hover:text-brand-blueDark">
                {site.email}
              </a>
            </li>
          </ul>
        </Reveal>
      </section>

      <CTASection
        eyebrow="Ready to sell online"
        title="Tell us what you sell and we will quote the store"
        description="Send your product range and roughly how many items you have. We will come back with a price and a timeline."
        whatsappFirst
        whatsappMessage={serviceEnquiry(SERVICE)}
        whatsappSource="service-shopify-stores"
        primaryLabel="Use the enquiry form"
        primaryTo="/contact"
      />
    </>
  )
}
