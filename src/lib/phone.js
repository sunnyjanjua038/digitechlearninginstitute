/**
 * WhatsApp number handling.
 *
 * Accepts the ways Pakistani numbers are normally typed (0300 1234567,
 * +92 300 1234567, 0092300..., 300 1234567) and normalises them to the
 * digits-only international form WhatsApp expects.
 *
 * International numbers are accepted too, for students living abroad.
 */

// Pakistani mobile networks all sit on 3 followed by 0–6, then 8 digits.
const PK_MOBILE = /^92(3[0-6]\d{8})$/

export function normalise(raw = '') {
  const digits = String(raw).replace(/[^\d+]/g, '')

  if (digits.startsWith('+')) return digits.slice(1).replace(/\D/g, '')

  const only = digits.replace(/\D/g, '')

  if (only.startsWith('0092')) return only.slice(2)   // 0092300... -> 92300...
  if (only.startsWith('92')) return only              // already international
  if (only.startsWith('0')) return '92' + only.slice(1) // 0300... -> 92300...
  if (/^3\d{9}$/.test(only)) return '92' + only       // 300... typed bare

  return only
}

/**
 * Returns { ok, number, reason }.
 * `number` is digits-only international format, ready for wa.me or the API.
 */
export function validateWhatsApp(raw = '') {
  const value = String(raw).trim()
  if (!value) {
    return { ok: false, number: '', reason: 'Please enter your WhatsApp number.' }
  }

  const number = normalise(value)

  if (!/^\d+$/.test(number)) {
    return { ok: false, number, reason: 'Please provide a correct WhatsApp number.' }
  }

  // Pakistani number: check it properly rather than just counting digits.
  if (number.startsWith('92')) {
    if (!PK_MOBILE.test(number)) {
      return {
        ok: false,
        number,
        reason: 'Please provide a correct WhatsApp number, like 0300 1234567.',
      }
    }
    return { ok: true, number, reason: '' }
  }

  // Anything else: accept a plausible international mobile number.
  if (number.length < 8 || number.length > 15) {
    return {
      ok: false,
      number,
      reason: 'Please provide a correct WhatsApp number with your country code.',
    }
  }

  return { ok: true, number, reason: '' }
}

/** Pretty version for confirmation screens: 92300... -> +92 300 1234567 */
export function formatForDisplay(raw = '') {
  const n = normalise(raw)
  if (PK_MOBILE.test(n)) return `+92 ${n.slice(2, 5)} ${n.slice(5)}`
  return n ? `+${n}` : ''
}
