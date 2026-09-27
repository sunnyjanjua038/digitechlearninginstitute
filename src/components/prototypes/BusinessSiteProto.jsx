import { useState } from 'react'
import { MapPin, Clock, Phone, Check, MessageCircle } from 'lucide-react'

const TABS = {
  Services: [
    ['AC installation', 'Split and window units, same-day fitting'],
    ['Repair and gas refill', 'Diagnosis, parts and refill in one visit'],
    ['Annual servicing', 'Two cleanings a year on a fixed contract'],
  ],
  Areas: [
    ['Kamalia', 'Same-day call-out'],
    ['Pir Mahal', 'Same-day call-out'],
    ['Toba Tek Singh', 'Next-day call-out'],
  ],
  Hours: [
    ['Monday to Saturday', '9:00 am — 8:00 pm'],
    ['Sunday', '11:00 am — 5:00 pm'],
    ['Emergency call-out', 'Any time, extra charge'],
  ],
}

export default function BusinessSiteProto() {
  const [tab, setTab] = useState('Services')
  const [name, setName] = useState('')
  const [need, setNeed] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <div className="text-ink-900">
      <header className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="font-display text-[16px] font-bold">Rehman Cooling</span>
        <span className="hidden items-center gap-1.5 text-[13px] text-ink-500 sm:flex">
          <Phone size={13} /> 0300 0000000
        </span>
      </header>

      <div className="bg-[#0A2F2C] px-5 py-8 text-white">
        <h3 className="max-w-[18ch] font-display text-[22px] font-extrabold leading-tight">
          AC repair in Kamalia, usually the same day
        </h3>
        <p className="mt-2.5 max-w-[40ch] text-[13.5px] text-white/70">
          Installation, gas refill and servicing. Call before 4pm and we reach you today.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-[12.5px] text-white/70">
          <span className="flex items-center gap-1.5"><MapPin size={13} /> 3 towns covered</span>
          <span className="flex items-center gap-1.5"><Clock size={13} /> Open till 8pm</span>
        </div>
      </div>

      <div className="flex gap-2 border-b border-line px-5 py-3">
        {Object.keys(TABS).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              tab === t ? 'bg-ink-900 text-white' : 'bg-mist text-ink-700 hover:bg-line'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-line">
        {TABS[tab].map(([title, text]) => (
          <li key={title} className="flex items-start justify-between gap-4 px-5 py-3.5">
            <span className="text-[13.5px] font-semibold">{title}</span>
            <span className="text-right text-[12.5px] text-ink-500">{text}</span>
          </li>
        ))}
      </ul>

      <div className="border-t border-line bg-mist/50 p-5">
        {sent ? (
          <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-4">
            <Check size={20} className="shrink-0 text-[#1F8F4E]" strokeWidth={3} />
            <p className="text-[13.5px] text-ink-700">
              Thanks {name || 'there'} — the shop owner gets this on WhatsApp straight away.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-[13px] font-semibold">Request a call-out</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-line px-3 py-2 text-[13.5px] outline-none focus:border-ink-900"
            />
            <input
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              placeholder="What needs fixing?"
              className="w-full rounded-lg border border-line px-3 py-2 text-[13.5px] outline-none focus:border-ink-900"
            />
            <button
              onClick={() => setSent(true)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F8F4E] py-2.5 text-[13.5px] font-semibold text-white"
            >
              <MessageCircle size={15} /> Send on WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
