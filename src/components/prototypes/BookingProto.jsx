import { useState } from 'react'
import { Calendar, Clock, Check, User } from 'lucide-react'

const SERVICES = [
  { name: 'General consultation', mins: 20, fee: 1500 },
  { name: 'Dental check-up', mins: 30, fee: 2500 },
  { name: 'Follow-up visit', mins: 15, fee: 800 },
]
const DAYS = [
  { label: 'Mon', date: '13' }, { label: 'Tue', date: '14' }, { label: 'Wed', date: '15' },
  { label: 'Thu', date: '16' }, { label: 'Fri', date: '17' },
]
const SLOTS = [
  { time: '10:00 am', free: true }, { time: '10:30 am', free: false },
  { time: '11:00 am', free: true }, { time: '11:30 am', free: true },
  { time: '4:00 pm', free: false }, { time: '4:30 pm', free: true },
]

export default function BookingProto() {
  const [service, setService] = useState(SERVICES[0])
  const [day, setDay] = useState(DAYS[1])
  const [slot, setSlot] = useState(null)
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center p-10 text-center text-ink-900">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#34C2A4]/20">
          <Check size={28} className="text-[#0E6B57]" strokeWidth={3} />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold">Appointment booked</h3>
        <p className="mt-2 max-w-xs text-[13.5px] text-ink-500">
          {service.name}, {day.label} {day.date} at {slot}. A reminder goes out on WhatsApp the
          evening before, and the slot is now blocked for everyone else.
        </p>
        <button
          onClick={() => { setDone(false); setSlot(null) }}
          className="mt-6 rounded-full bg-ink-900 px-5 py-2.5 text-[14px] font-semibold text-white"
        >
          Book another
        </button>
      </div>
    )
  }

  return (
    <div className="p-5 text-ink-900">
      <div className="flex items-center gap-2.5 border-b border-line pb-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A2F2C] text-[13px] font-bold text-white">
          NC
        </span>
        <div>
          <p className="font-display text-[15px] font-bold leading-tight">Noor Clinic</p>
          <p className="text-[12px] text-ink-500">Book an appointment</p>
        </div>
      </div>

      <p className="mt-5 text-[12.5px] font-semibold">Choose a service</p>
      <div className="mt-2 space-y-2">
        {SERVICES.map((s) => (
          <button
            key={s.name}
            onClick={() => setService(s)}
            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
              service.name === s.name ? 'border-ink-900 bg-mist/60' : 'border-line hover:border-ink-900/40'
            }`}
          >
            <span>
              <span className="block text-[13.5px] font-semibold">{s.name}</span>
              <span className="mt-0.5 flex items-center gap-1 text-[12px] text-ink-500">
                <Clock size={11} /> {s.mins} minutes
              </span>
            </span>
            <span className="text-[13px] font-semibold tabular-nums">Rs {s.fee.toLocaleString('en-PK')}</span>
          </button>
        ))}
      </div>

      <p className="mt-5 flex items-center gap-1.5 text-[12.5px] font-semibold">
        <Calendar size={13} /> Pick a day
      </p>
      <div className="mt-2 flex gap-2 overflow-x-auto">
        {DAYS.map((d) => (
          <button
            key={d.date}
            onClick={() => { setDay(d); setSlot(null) }}
            className={`shrink-0 rounded-xl border px-4 py-2.5 text-center transition-colors ${
              day.date === d.date ? 'border-ink-900 bg-ink-900 text-white' : 'border-line hover:border-ink-900/40'
            }`}
          >
            <span className="block text-[11px] opacity-70">{d.label}</span>
            <span className="block text-[15px] font-bold">{d.date}</span>
          </button>
        ))}
      </div>

      <p className="mt-5 text-[12.5px] font-semibold">Available times</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {SLOTS.map((s) => (
          <button
            key={s.time}
            disabled={!s.free}
            onClick={() => setSlot(s.time)}
            className={`rounded-lg border py-2 text-[12.5px] font-medium transition-colors ${
              !s.free
                ? 'cursor-not-allowed border-line bg-mist text-ink-300 line-through'
                : slot === s.time
                  ? 'border-ink-900 bg-ink-900 text-white'
                  : 'border-line hover:border-ink-900'
            }`}
          >
            {s.time}
          </button>
        ))}
      </div>

      <button
        disabled={!slot}
        onClick={() => setDone(true)}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[14px] font-semibold transition-colors ${
          slot ? 'bg-[#1F8F4E] text-white hover:bg-[#177A41]' : 'cursor-not-allowed bg-mist text-ink-300'
        }`}
      >
        <User size={15} />
        {slot ? `Confirm ${day.label} ${day.date}, ${slot}` : 'Choose a time first'}
      </button>
    </div>
  )
}
