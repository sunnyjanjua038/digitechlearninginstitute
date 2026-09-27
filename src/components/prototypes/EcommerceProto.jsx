import { useState } from 'react'
import { Star, Truck, ShieldCheck, Check, Minus, Plus } from 'lucide-react'

const COLOURS = [
  { name: 'Charcoal', hex: '#3A3F42' },
  { name: 'Sand', hex: '#D8C9AE' },
  { name: 'Olive', hex: '#6B7455' },
]
const SIZES = [
  { label: 'S', stock: 4 },
  { label: 'M', stock: 0 },
  { label: 'L', stock: 12 },
  { label: 'XL', stock: 2 },
]

export default function EcommerceProto() {
  const [colour, setColour] = useState(COLOURS[0])
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const price = 4650
  const chosen = SIZES.find((s) => s.label === size)

  return (
    <div className="grid grid-cols-1 gap-6 p-5 text-ink-900 sm:grid-cols-2">
      <div>
        <div
          className="flex h-52 items-center justify-center rounded-xl transition-colors duration-500 sm:h-64"
          style={{ background: colour.hex }}
        >
          <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-ink-700">
            {colour.name}
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          {COLOURS.map((c) => (
            <button
              key={c.name}
              onClick={() => setColour(c)}
              aria-label={c.name}
              className={`h-9 flex-1 rounded-lg border-2 transition-all ${
                colour.name === c.name ? 'border-ink-900' : 'border-transparent'
              }`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-[12px] text-ink-500">Winter collection</p>
        <h3 className="mt-1 font-display text-[19px] font-bold leading-tight">
          Heavy Cotton Overshirt
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <Star key={i} size={13} className="fill-[#EFA034] text-[#EFA034]" />
          ))}
          <Star size={13} className="text-line" />
          <span className="ml-1 text-[12px] text-ink-500">48 reviews</span>
        </div>
        <p className="mt-3 font-display text-[20px] font-bold">
          Rs {(price * qty).toLocaleString('en-PK')}
        </p>

        <p className="mt-5 text-[12.5px] font-semibold">Size</p>
        <div className="mt-2 flex gap-2">
          {SIZES.map((s) => {
            const out = s.stock === 0
            return (
              <button
                key={s.label}
                disabled={out}
                onClick={() => { setSize(s.label); setAdded(false) }}
                className={`h-10 w-11 rounded-lg border text-[13px] font-semibold transition-colors ${
                  out
                    ? 'cursor-not-allowed border-line bg-mist text-ink-300 line-through'
                    : size === s.label
                      ? 'border-ink-900 bg-ink-900 text-white'
                      : 'border-line hover:border-ink-900'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </div>
        {chosen && chosen.stock <= 4 && (
          <p className="mt-2 text-[12px] font-medium text-[#8E3A1E]">
            Only {chosen.stock} left in {chosen.label}
          </p>
        )}

        <div className="mt-4 flex items-center gap-3">
          <div className="flex items-center gap-3 rounded-full border border-line px-3 py-1.5">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Fewer"><Minus size={13} /></button>
            <span className="w-4 text-center text-[13px] font-semibold">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="More"><Plus size={13} /></button>
          </div>
          <button
            disabled={!size}
            onClick={() => setAdded(true)}
            className={`flex-1 rounded-full py-2.5 text-[13.5px] font-semibold transition-colors ${
              size ? 'bg-ink-900 text-white hover:opacity-85' : 'cursor-not-allowed bg-mist text-ink-300'
            }`}
          >
            {added ? 'Added to bag' : size ? 'Add to bag' : 'Choose a size'}
          </button>
        </div>

        {added && (
          <p className="mt-2.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#146336]">
            <Check size={13} strokeWidth={3} /> {qty} × size {size} in {colour.name} added
          </p>
        )}

        <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[12.5px] text-ink-500">
          <li className="flex items-center gap-2"><Truck size={13} /> Free delivery over Rs 5,000</li>
          <li className="flex items-center gap-2"><ShieldCheck size={13} /> 7-day exchange, cash on delivery</li>
        </ul>
      </div>
    </div>
  )
}
