import { useEffect } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import CTASection from '../components/CTASection.jsx'
import { services } from '../data/services.js'

export default function Services() {
  useEffect(() => {
    document.title = 'Software Services | DigiTech Learning Institute'
  }, [])

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-4xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">Software Services</p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Professional Software & Web Development Services
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-300 sm:text-lg">
            We help businesses establish a strong digital presence and build software
            solutions tailored to their needs.
          </p>
        </div>
      </section>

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
        eyebrow="Have a Project in Mind?"
        title="Let's Build Your Website or Software"
        description="Tell us about your business and what you need — we'll get back to you with next steps."
        primaryLabel="Request a Quote"
        primaryTo="/contact"
      />
    </>
  )
}
