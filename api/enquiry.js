/**
 * POST /api/enquiry
 *
 * Receives a contact-form submission and sends it to the business owner's
 * WhatsApp through the WhatsApp Cloud API. This is what makes the form send
 * directly instead of opening WhatsApp on the visitor's device.
 *
 * Deploys as-is on Vercel (put this file at /api/enquiry.js) and works with
 * only small changes on Netlify Functions or Cloudflare Workers.
 *
 * ---------------------------------------------------------------------------
 * Environment variables to set on your host (never commit these):
 *
 *   WHATSAPP_TOKEN            Permanent access token from your Meta app
 *   WHATSAPP_PHONE_NUMBER_ID  The sending number's ID, from the Meta dashboard
 *   OWNER_WHATSAPP            923116496500  (where enquiries are delivered)
 *   WHATSAPP_TEMPLATE         Name of your approved template, e.g. website_enquiry
 *   WHATSAPP_TEMPLATE_LANG    Template language code, usually en or en_US
 *
 * ---------------------------------------------------------------------------
 * IMPORTANT, and the reason a template is used below:
 *
 * The Cloud API only lets you send free-form text to someone who has messaged
 * your business in the last 24 hours. Enquiry notifications to the owner fall
 * outside that window, so they must go as an approved template message. Create
 * a template in the Meta dashboard with one body variable, for example:
 *
 *     New website enquiry:
 *     {{1}}
 *
 * Meta usually approves a utility template like this within a few hours. Until
 * it is approved the code falls back to a plain text message, which will only
 * be delivered if the owner has messaged the business number recently.
 */

const GRAPH_VERSION = 'v21.0'

function clean(value, max = 900) {
  if (typeof value !== 'string') return ''
  // Template variables reject newlines and runs of whitespace.
  return value.replace(/\s+/g, ' ').trim().slice(0, max)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Use POST.' })
  }

  const {
    WHATSAPP_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID,
    OWNER_WHATSAPP,
    WHATSAPP_TEMPLATE,
    WHATSAPP_TEMPLATE_LANG = 'en',
  } = process.env

  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !OWNER_WHATSAPP) {
    // Configuration is missing — tell the frontend so it can fall back to a
    // wa.me link rather than silently dropping someone's enquiry.
    return res.status(503).json({ error: 'WhatsApp sending is not configured yet.' })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
  const { name, phone, email, service, message, text } = body

  if (!clean(name) || !clean(phone) || !clean(message)) {
    return res.status(400).json({ error: 'Name, phone and message are required.' })
  }

  // Very small rate guard: reject absurdly long payloads outright.
  if (JSON.stringify(body).length > 6000) {
    return res.status(413).json({ error: 'That message is too long.' })
  }

  const summary = clean(
    text ||
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        service ? `Interested in: ${service}` : null,
        `Message: ${message}`,
      ]
        .filter(Boolean)
        .join(' | '),
  )

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`

  const payload = WHATSAPP_TEMPLATE
    ? {
        messaging_product: 'whatsapp',
        to: OWNER_WHATSAPP,
        type: 'template',
        template: {
          name: WHATSAPP_TEMPLATE,
          language: { code: WHATSAPP_TEMPLATE_LANG },
          components: [
            { type: 'body', parameters: [{ type: 'text', text: summary }] },
          ],
        },
      }
    : {
        messaging_product: 'whatsapp',
        to: OWNER_WHATSAPP,
        type: 'text',
        text: { body: summary },
      }

  try {
    const wa = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const result = await wa.json().catch(() => ({}))

    if (!wa.ok) {
      console.error('WhatsApp API rejected the message:', result)
      return res.status(502).json({
        error: result?.error?.message || 'WhatsApp refused the message.',
      })
    }

    return res.status(200).json({ ok: true, id: result?.messages?.[0]?.id })
  } catch (err) {
    console.error('Could not reach the WhatsApp API:', err)
    return res.status(502).json({ error: 'Could not reach WhatsApp.' })
  }
}
