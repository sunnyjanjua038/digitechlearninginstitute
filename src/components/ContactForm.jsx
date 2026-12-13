import { useState } from 'react'
import { Send, CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { courses } from '../data/courses.js'
import { services } from '../data/services.js'
import {
  waLink, buildEnquiryMessage, sendEnquiry,
  WHATSAPP_API_ENABLED, handOffToWhatsApp,
} from '../lib/whatsapp.js'
import { validateWhatsApp, formatForDisplay } from '../lib/phone.js'

const options = [
  ...courses.map((c) => c.title),
  ...services.map((s) => s.title),
]

const empty = { name: '', phone: '', email: '', service: '', message: '' }

/**
 * Submits straight to our own /api/enquiry endpoint, which forwards the
 * message to the business WhatsApp. The visitor stays on the page — WhatsApp
 * never opens on their device.
 *
 * If the endpoint is unreachable or not configured yet, we fall back to a
 * wa.me link so an enquiry is never silently lost.
 */
export default function ContactForm({ defaultService = '' }) {
  const [formData, setFormData] = useState({ ...empty, service: defaultService })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | handoff | stalled

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!formData.name.trim()) next.name = 'Please tell us your name.'
    const phone = validateWhatsApp(formData.phone)
    if (!phone.ok) next.phone = phone.reason
    if (!formData.message.trim()) next.message = 'Add a line about what you need.'
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      next.email = 'That email address looks incomplete.'
    }
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const phone = validateWhatsApp(formData.phone)
    const payload = { ...formData, phone: phone.number }
    const text = buildEnquiryMessage(payload)

    // No server sender configured yet: open WhatsApp now, inside the click.
    // Doing it after an await gets blocked, which would leave the visitor
    // looking at a success screen while nothing had been sent.
    if (!WHATSAPP_API_ENABLED) {
      handOffToWhatsApp(text, 'contact-form')
      setStatus('handoff')
      return
    }

    setStatus('sending')
    let result = await sendEnquiry(payload)
    if (!result.ok) result = await sendEnquiry(payload) // one quiet retry

    // Never claim success unless the server confirmed it.
    setStatus(result.ok ? 'sent' : 'stalled')
  }

  const reset = () => {
    setFormData({ ...empty, service: defaultService })
    setStatus('idle')
    setErrors({})
  }

  if (status === 'sent') {
    return (
      <div className="animate-riseIn py-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-mint/25">
          <CheckCircle2 size={26} className="text-brand-mintDark" />
        </span>
        <h3 className="mt-5 font-display text-[1.4rem] font-bold">Message sent</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ink-500">
          It has gone through to our WhatsApp. We will reply on{' '}
          {formatForDisplay(formData.phone)}, usually the same day.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 text-[14px] font-medium text-ink-500 underline underline-offset-4 hover:text-ink-900"
        >
          Send another message
        </button>
      </div>
    )
  }

  if (status === 'handoff' || status === 'stalled') {
    return (
      <div className="animate-riseIn py-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1F8F4E]/15">
          <MessageCircle size={26} className="text-[#1F8F4E]" />
        </span>
        <h3 className="mt-5 font-display text-[1.4rem] font-bold">One more tap</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ink-500">
          WhatsApp should have opened with your message written out.{' '}
          <span className="font-medium text-ink-900">
            It only reaches us once you press send there.
          </span>
        </p>
        <a
          href={waLink(buildEnquiryMessage(formData))}
          data-wa-source="contact-form-fallback"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-7"
        >
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={reset}
          className="mt-4 block w-full text-[14px] font-medium text-ink-500 underline underline-offset-4 hover:text-ink-900"
        >
          Send another message
        </button>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <fieldset disabled={sending} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={`field ${errors.name ? '!border-brand-clay' : ''}`}
              placeholder="e.g. Ahmed Raza"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="field-label">Your WhatsApp number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className={`field ${errors.phone ? '!border-brand-clay' : ''}`}
              placeholder="03XX XXXXXXX"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="field-label">
              Email <span className="font-normal text-ink-500">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={`field ${errors.email ? '!border-brand-clay' : ''}`}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="service" className="field-label">What is this about?</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="field"
            >
              <option value="">Choose a course or service</option>
              {options.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
              <option value="Something else">Something else</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="field-label">Your message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className={`field resize-none ${errors.message ? '!border-brand-clay' : ''}`}
            placeholder="Tell us what you want to learn, or describe the website or store you need."
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.message}</p>}
        </div>
      </fieldset>

      <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
        {sending ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending
          </>
        ) : (
          <>
            <Send size={17} />
            Send message
          </>
        )}
      </button>

      <p className="text-[13px] leading-relaxed text-ink-500" aria-live="polite">
        {sending
          ? 'Sending your message to our WhatsApp…'
          : WHATSAPP_API_ENABLED
            ? 'Your message is delivered straight to our WhatsApp. You stay on this page.'
            : 'This opens WhatsApp with your message written out — press send there to finish.'}
      </p>
    </form>
  )
}
