import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import CTASection from '../components/CTASection.jsx'
import PricingSection from '../components/PricingSection.jsx'
import Seo from '../components/Seo.jsx'
import { BUSINESS_MESSAGE } from '../lib/whatsapp.js'
import { services } from '../data/services.js'

export default function Services() {
  return (
    <>
      <Seo
        title="Website & Software Services with Prices | DigiTech, Kamalia"
        description="Business websites from Rs 25,000, Shopify stores from Rs 45,000 and custom business software for Pakistani businesses. Fixed price agreed before we start."
        path="/services"
      />
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-4xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 justify-center !text-brand-cyan">Services &amp; prices</p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Websites, stores and software for your business
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-300 sm:text-lg">
            Fixed prices, agreed before we start. Pick a package below, or tell us what you
            need and we will quote it on WhatsApp.
          </p>
        </div>
      </section>

      <PricingSection className="!border-t-0" />

      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <SectionHeading
          eyebrow="What We Build"
          title="End-to-End Web & Software Solutions"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Have a project in mind?"
        title="Tell us what you need and get a price today"
        description="Send a WhatsApp message about your business. We reply with a fixed price and a delivery date."
        whatsappFirst
        whatsappMessage={BUSINESS_MESSAGE}
        whatsappSource="cta-services"
        primaryLabel="Use the enquiry form"
        primaryTo="/contact"
      />
    </>
  )
}
