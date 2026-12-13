import { useEffect, useRef, useState } from 'react'
import { X, Check, Loader2, CheckCircle2, Send, MessageCircle } from 'lucide-react'
import { courses } from '../data/courses.js'
import { site } from '../data/site.js'
import {
  buildEnrollMessage, sendEnquiry, waLink,
  WHATSAPP_API_ENABLED, handOffToWhatsApp,
} from '../lib/whatsapp.js'
import { validateWhatsApp, formatForDisplay } from '../lib/phone.js'

const TITLES = {
  sent: 'Request received',
  whatsapp: 'One more tap',
  stalled: 'One more tap',
}

const empty = {
  firstName: '', lastName: '', email: '', address: '', phone: '', note: '',
}

export default function EnrollModal({ open, onClose, presetSkills = [] }) {
  const [form, setForm] = useState(empty)
  const [skills, setSkills] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | whatsapp | stalled
  const [sentText, setSentText] = useState('')
  const firstField = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    setSkills(presetSkills.filter(Boolean))
    setStatus('idle')
    setErrors({})
    const id = setTimeout(() => firstField.current?.focus(), 80)
    return () => clearTimeout(id)
    // presetSkills is a fresh array each open; keying off `open` is deliberate
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Lock the page behind the modal and close it on Escape
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  const toggleSkill = (title) => {
    setSkills((s) => (s.includes(title) ? s.filter((x) => x !== title) : [...s, title]))
    if (errors.skills) setErrors((x) => ({ ...x, skills: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required.'
    if (!form.lastName.trim()) next.lastName = 'Last name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'That email looks incomplete.'
    if (!form.address.trim()) next.address = 'Address is required.'

    const phone = validateWhatsApp(form.phone)
    if (!phone.ok) next.phone = phone.reason
    if (skills.length === 0) next.skills = 'Choose at least one skill.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const payload = { ...form, phone: phone.number, skills }
    const text = buildEnrollMessage(payload)
    setSentText(text)

    // No server sender configured: open WhatsApp now, while we still have the
    // click. Doing this after an await gets blocked by the browser.
    if (!WHATSAPP_API_ENABLED) {
      handOffToWhatsApp(text, 'enrol-form')
      setStatus('whatsapp')
      return
    }

    setStatus('sending')
    const result = await sendEnquiry({ ...payload, text, kind: 'enrolment' })

    // Only claim success when the server actually confirmed it.
    setStatus(result.ok ? 'sent' : 'stalled')
  }

  const sending = status === 'sending'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-title"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        ref={panel}
        className="animate-riseIn max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-surface shadow-lift sm:rounded-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface px-6 py-5">
          <div>
            <h2 id="enroll-title" className="font-display text-[1.4rem] font-bold leading-tight">
              {TITLES[status] || 'Enrol at DigiTech'}
            </h2>
            {(status === 'idle' || status === 'sending') && (
              <p className="mt-1 text-[14px] text-ink-500">
                Pick what you want to learn. It comes straight to our WhatsApp.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 rounded-lg p-2 text-ink-500 transition-colors hover:text-ink-900"
          >
            <X size={22} />
          </button>
        </div>

        {status === 'sent' || status === 'whatsapp' || status === 'stalled' ? (
          <div className="px-6 py-12 text-center">
            {status === 'sent' ? (
              <>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-mint/25">
                  <CheckCircle2 size={26} className="text-brand-mintDark" />
                </span>
                <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-ink-500">
                  Thanks {form.firstName}. Your request for{' '}
                  <span className="font-medium text-ink-900">{skills.join(', ')}</span> reached us,
                  and we will reply on {formatForDisplay(form.phone)} with the schedule and fee.
                </p>
                <button type="button" onClick={onClose} className="btn-primary mt-7">Close</button>
              </>
            ) : (
              <>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1F8F4E]/15">
                  <MessageCircle size={26} className="text-[#1F8F4E]" />
                </span>
                <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-ink-500">
                  WhatsApp should have opened with your details already written out.{' '}
                  <span className="font-medium text-ink-900">
                    Your request is not with us until you press send there.
                  </span>
                </p>
                <a
                  href={waLink(sentText)}
                  data-wa-source="enrol-form-fallback"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp mt-7"
                >
                  <MessageCircle size={17} />
                  {status === 'stalled' ? 'Send it on WhatsApp' : 'Open WhatsApp again'}
                </a>
                <p className="mt-5 text-[14px] text-ink-500">
                  Or call us on {site.phoneDisplay}.
                </p>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={submit} className="px-6 py-6">
            <fieldset disabled={sending} className="space-y-5">
              <div>
                <p className="field-label">What do you want to learn?</p>
                <div className="flex flex-wrap gap-2">
                  {courses.map((c) => {
                    const on = skills.includes(c.title)
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => toggleSkill(c.title)}
                        aria-pressed={on}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-[14px] font-medium transition-all duration-200 ${
                          on
                            ? 'border-brand-blue bg-brand-blue/20 text-ink-900'
                            : 'border-line text-ink-700 hover:border-brand-blueDark'
                        }`}
                      >
                        {on && <Check size={13} strokeWidth={3} className="text-brand-blueDark" />}
                        {c.title}
                      </button>
                    )
                  })}
                </div>
                {errors.skills && <p className="mt-2 text-[13px] text-brand-clay">{errors.skills}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="field-label">First name</label>
                  <input
                    ref={firstField}
                    id="firstName" name="firstName" value={form.firstName} onChange={set}
                    className={`field ${errors.firstName ? '!border-brand-clay' : ''}`}
                    placeholder="Ahmed"
                  />
                  {errors.firstName && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className="field-label">Last name</label>
                  <input
                    id="lastName" name="lastName" value={form.lastName} onChange={set}
                    className={`field ${errors.lastName ? '!border-brand-clay' : ''}`}
                    placeholder="Raza"
                  />
                  {errors.lastName && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enroll-email" className="field-label">Email</label>
                  <input
                    id="enroll-email" name="email" type="email" value={form.email} onChange={set}
                    className={`field ${errors.email ? '!border-brand-clay' : ''}`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="enroll-phone" className="field-label">WhatsApp number</label>
                  <input
                    id="enroll-phone" name="phone" type="tel" value={form.phone} onChange={set}
                    className={`field ${errors.phone ? '!border-brand-clay' : ''}`}
                    placeholder="0300 1234567"
                  />
                  {errors.phone && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="address" className="field-label">Address</label>
                <input
                  id="address" name="address" value={form.address} onChange={set}
                  className={`field ${errors.address ? '!border-brand-clay' : ''}`}
                  placeholder="Street, area, city"
                />
                {errors.address && <p className="mt-1.5 text-[13px] text-brand-clay">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="note" className="field-label">
                  Anything else <span className="font-normal text-ink-500">(optional)</span>
                </label>
                <textarea
                  id="note" name="note" rows={3} value={form.note} onChange={set}
                  className="field resize-none"
                  placeholder="Your current level, preferred class timing, questions."
                />
              </div>
            </fieldset>

            <button type="submit" disabled={sending} className="btn-primary mt-6 w-full">
              {sending ? (<><Loader2 size={18} className="animate-spin" />Sending</>)
                       : (<><Send size={17} />Send to WhatsApp</>)}
            </button>
            <p className="mt-3 text-center text-[13px] text-ink-500">
              Goes to {site.phoneDisplay}. We usually reply the same day.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
