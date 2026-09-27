import { WA_NUMBER } from '../data/site.js'

/**
 * Build a wa.me link with a pre-filled message.
 * wa.me opens the WhatsApp app on mobile and WhatsApp Web on desktop.
 */
export function waLink(message = '', number = WA_NUMBER) {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/**
 * Turn contact-form values into a tidy WhatsApp message.
 * Empty fields are dropped so the message never contains blank lines.
 */
export function buildEnquiryMessage({ name, phone, email, service, message }) {
  const details = [
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    email && `Email: ${email}`,
    service && `Interested in: ${service}`,
  ].filter(Boolean)

  const blocks = [
    'New enquiry from the DigiTech website',
    details.join('\n'),
    message && `Message: ${message}`,
  ].filter(Boolean)

  return blocks.join('\n\n')
}

/**
 * Short message used by "Ask about this course" style buttons.
 */
export function courseEnquiry(title) {
  return `Hello DigiTech, I'd like to know more about the ${title} course — schedule, fee and how to join.`
}

export function serviceEnquiry(title) {
  return `Hello DigiTech, I'd like a quote for ${title}.`
}

/**
 * Open WhatsApp in a new tab. Returns false when the browser blocked it,
 * so the caller can show a manual link instead.
 */
export function openWhatsApp(message, number = WA_NUMBER) {
  const url = waLink(message, number)
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  return Boolean(win)
}

/**
 * The endpoint that actually sends the WhatsApp message.
 * Set VITE_ENQUIRY_ENDPOINT in .env to point somewhere else.
 */
export const ENQUIRY_ENDPOINT =
  import.meta.env?.VITE_ENQUIRY_ENDPOINT || '/api/enquiry'

/**
 * Posts the enquiry to our own server, which sends it on to WhatsApp through
 * the WhatsApp Cloud API. The visitor never leaves the page.
 *
 * Resolves to { ok: true } on success, or { ok: false, reason } so the caller
 * can fall back to a wa.me link rather than losing the enquiry.
 */
export async function sendEnquiry(formData) {
  try {
    const res = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        text: buildEnquiryMessage(formData),
        sentAt: new Date().toISOString(),
      }),
    })

    if (!res.ok) {
      const body = await res.text().catch(() => '')
      return { ok: false, reason: `Server responded ${res.status}. ${body}`.trim() }
    }
    return { ok: true }
  } catch (err) {
    return { ok: false, reason: err?.message || 'Could not reach the server.' }
  }
}

/** Enrolment modal -> a readable WhatsApp message. */
export function buildEnrollMessage({ firstName, lastName, email, address, phone, skills = [], note }) {
  const blocks = [
    'New enrolment request from the DigiTech website',
    [
      `Name: ${[firstName, lastName].filter(Boolean).join(' ')}`,
      `WhatsApp: +${phone}`,
      email && `Email: ${email}`,
      address && `Address: ${address}`,
    ].filter(Boolean).join('\n'),
    skills.length ? `Wants to learn:\n${skills.map((s) => `- ${s}`).join('\n')}` : null,
    note && `Note: ${note}`,
  ].filter(Boolean)

  return blocks.join('\n\n')
}

/**
 * Is the server-side WhatsApp sender configured and switched on?
 *
 * Set VITE_WHATSAPP_API_ENABLED=true only once api/enquiry.js has real Cloud
 * API credentials. While it is off we do NOT pretend to send: the form hands
 * the message to WhatsApp instead, from inside the click, which actually works.
 */
export const WHATSAPP_API_ENABLED =
  String(import.meta.env.VITE_WHATSAPP_API_ENABLED) === 'true'

/**
 * Opens WhatsApp with the message pre-filled.
 *
 * MUST be called synchronously inside a click handler. Calling it after an
 * `await` loses the user-gesture context and browsers silently block it —
 * which is exactly how the form used to claim success while sending nothing.
 */
export function handOffToWhatsApp(text) {
  const url = waLink(text)
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) window.location.href = url  // popup blocked: navigate instead
}
