import { useMemo, useState } from 'react'
import {
  ShoppingBag, Plus, Minus, Check, Search, ArrowLeft, Lock,
  CreditCard, Banknote, Star, Truck, ChevronRight,
} from 'lucide-react'
import { ProductArt, StoreBanner, TONES } from './Art.jsx'

const PRODUCTS = [
  { id: 1, name: 'Lawn Kurta, Ivory', price: 3450, cat: 'Kurtas', kind: 'kurta', tone: TONES.ivory, rating: 4.6, stock: 14,
    blurb: 'Lightweight summer lawn with a plain round neck. Comes with matching buttons.' },
  { id: 2, name: 'Embroidered Shawl', price: 5200, cat: 'Shawls', kind: 'shawl', tone: TONES.sage, rating: 4.8, stock: 6,
    blurb: 'Hand-embroidered border on a soft wool blend. Warm enough for December mornings.' },
  { id: 3, name: 'Cotton Kurta, Olive', price: 2990, cat: 'Kurtas', kind: 'kurta', tone: TONES.olive, rating: 4.4, stock: 21,
    blurb: 'Thick cotton that holds its shape after washing. Side pockets, full sleeves.' },
  { id: 4, name: 'Silk Dupatta, Rust', price: 2150, cat: 'Dupattas', kind: 'dupatta', tone: TONES.rust, rating: 4.7, stock: 9,
    blurb: 'Two and a half metres of pure silk with a rolled hem.' },
  { id: 5, name: 'Block Print Kurta', price: 3800, cat: 'Kurtas', kind: 'kurta', tone: TONES.plum, rating: 4.5, stock: 3,
    blurb: 'Hand block printed in Multan. No two pieces are exactly the same.' },
  { id: 6, name: 'Wool Shawl, Charcoal', price: 6400, cat: 'Shawls', kind: 'shawl', tone: TONES.charcoal, rating: 4.9, stock: 11,
    blurb: 'Heavy wool with a fringed edge. The one you keep for ten years.' },
]

const CATS = ['All', 'Kurtas', 'Shawls', 'Dupattas']
const SIZES = ['S', 'M', 'L', 'XL']
const rupees = (n) => 'Rs ' + n.toLocaleString('en-PK')

export default function ShopifyStoreProto() {
  const [view, setView] = useState('shop') // shop | product | cart | pay | done
  const [cat, setCat] = useState('All')
  const [active, setActive] = useState(null)
  const [size, setSize] = useState('M')
  const [cart, setCart] = useState({})
  const [method, setMethod] = useState('cod')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' })
  const [orderNo] = useState(() => 'SC-' + Math.floor(1000 + Math.random() * 8999))

  const shown = useMemo(
    () => (cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)),
    [cat],
  )

  const lines = Object.entries(cart)
    .map(([key, qty]) => {
      const [id, sz] = key.split('|')
      return { key, ...PRODUCTS.find((p) => p.id === Number(id)), size: sz, qty }
    })
    .filter((l) => l.qty > 0)

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const delivery = subtotal > 5000 || subtotal === 0 ? 0 : 250
  const total = subtotal + delivery
  const count = lines.reduce((s, l) => s + l.qty, 0)

  const add = (product, sz, by = 1) => {
    const key = `${product.id}|${sz}`
    setCart((c) => ({ ...c, [key]: Math.max(0, (c[key] || 0) + by) }))
  }

  const cardDigits = card.number.replace(/\s/g, '')
  const cardValid =
    method === 'cod' || (cardDigits.length >= 12 && card.expiry.length >= 4 && card.cvc.length >= 3)

  const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  const Header = ({ back, title }) => (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E5E3DC] bg-white px-4 py-3">
      {back ? (
        <button onClick={back} className="flex items-center gap-1.5 text-[13px] font-medium text-[#5A6D68]">
          <ArrowLeft size={15} /> Back
        </button>
      ) : (
        <span className="font-display text-[16px] font-bold tracking-tight">SAIRA&nbsp;&amp;&nbsp;CO</span>
      )}

      {title ? (
        <span className="font-display text-[14px] font-semibold">{title}</span>
      ) : (
        <span className="hidden items-center gap-2 rounded-full bg-[#F1F0EA] px-3 py-1.5 sm:flex">
          <Search size={13} className="text-[#5A6D68]" />
          <span className="text-[12px] text-[#5A6D68]">Search</span>
        </span>
      )}

      <button
        onClick={() => count && setView('cart')}
        className="relative flex items-center gap-1.5 rounded-full bg-[#0D211E] px-3 py-1.5 text-[12.5px] font-semibold text-white"
      >
        <ShoppingBag size={13} />
        {count}
      </button>
    </header>
  )

  if (view === 'done') {
    return (
      <div className="proto-screen flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1F8F4E]/15">
          <Check size={30} className="text-[#1F8F4E]" strokeWidth={3} />
        </span>
        <h3 className="mt-5 font-display text-[1.3rem] font-bold">Order {orderNo} confirmed</h3>
        <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-[#5A6D68]">
          {method === 'cod'
            ? `Paying ${rupees(total)} in cash when it arrives.`
            : `${rupees(total)} charged to the card ending ${cardDigits.slice(-4)}.`}{' '}
          A confirmation goes to the customer, and the order drops into the shop owner&rsquo;s
          Shopify admin.
        </p>
        <div className="mt-5 flex items-center gap-2 rounded-full bg-[#F1F0EA] px-4 py-2 text-[12.5px] text-[#5A6D68]">
          <Truck size={14} /> Delivery in 2 to 4 working days
        </div>
        <button
          onClick={() => { setCart({}); setView('shop') }}
          className="mt-7 rounded-full bg-[#0D211E] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          Back to the shop
        </button>
        <p className="mt-4 text-[11.5px] text-[#8B9994]">
          Demonstration only — no payment is processed.
        </p>
      </div>
    )
  }

  if (view === 'pay') {
    return (
      <div className="proto-screen">
        <Header back={() => setView('cart')} title="Checkout" />
        <div className="space-y-5 p-5">
          <div>
            <p className="text-[12.5px] font-semibold">Delivery address</p>
            <div className="mt-2 space-y-2">
              <input defaultValue="Ayesha Malik" aria-label="Name" className="w-full rounded-lg border border-[#E5E3DC] px-3 py-2 text-[13px] outline-none focus:border-[#0D211E]" />
              <input defaultValue="House 14, Street 6, Kamalia" aria-label="Address" className="w-full rounded-lg border border-[#E5E3DC] px-3 py-2 text-[13px] outline-none focus:border-[#0D211E]" />
              <input defaultValue="0300 1234567" aria-label="Phone" className="w-full rounded-lg border border-[#E5E3DC] px-3 py-2 text-[13px] outline-none focus:border-[#0D211E]" />
            </div>
          </div>

          <div>
            <p className="text-[12.5px] font-semibold">Payment method</p>
            <div className="mt-2 space-y-2">
              {[
                { id: 'cod', icon: Banknote, label: 'Cash on delivery', note: 'Pay the rider when it arrives' },
                { id: 'card', icon: CreditCard, label: 'Debit or credit card', note: 'Visa, Mastercard' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                    method === m.id ? 'border-[#0D211E] bg-[#F1F0EA]' : 'border-[#E5E3DC]'
                  }`}
                >
                  <m.icon size={17} className="shrink-0 text-[#5A6D68]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold">{m.label}</span>
                    <span className="block text-[11.5px] text-[#5A6D68]">{m.note}</span>
                  </span>
                  <span
                    className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                      method === m.id ? 'border-[#0D211E] bg-[#0D211E]' : 'border-[#CFD4CE]'
                    }`}
                  />
                </button>
              ))}
            </div>

            {method === 'card' && (
              <div className="mt-3 space-y-2 rounded-xl border border-[#E5E3DC] p-4">
                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5A6D68]">
                  <Lock size={12} /> Test card — try 4242 4242 4242 4242
                </p>
                <input
                  value={card.number}
                  onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })}
                  placeholder="Card number"
                  aria-label="Card number"
                  inputMode="numeric"
                  className="w-full rounded-lg border border-[#E5E3DC] px-3 py-2 font-mono text-[13px] outline-none focus:border-[#0D211E]"
                />
                <div className="flex gap-2">
                  <input
                    value={card.expiry}
                    onChange={(e) => setCard({ ...card, expiry: e.target.value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2') })}
                    placeholder="MM/YY"
                    aria-label="Expiry"
                    inputMode="numeric"
                    className="w-1/2 rounded-lg border border-[#E5E3DC] px-3 py-2 font-mono text-[13px] outline-none focus:border-[#0D211E]"
                  />
                  <input
                    value={card.cvc}
                    onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                    placeholder="CVC"
                    aria-label="CVC"
                    inputMode="numeric"
                    className="w-1/2 rounded-lg border border-[#E5E3DC] px-3 py-2 font-mono text-[13px] outline-none focus:border-[#0D211E]"
                  />
                </div>
              </div>
            )}
          </div>

          <dl className="space-y-1.5 rounded-xl bg-[#F1F0EA] p-4 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-[#5A6D68]">Subtotal</dt>
              <dd className="tabular-nums">{rupees(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5A6D68]">Delivery</dt>
              <dd className="tabular-nums">{delivery === 0 ? 'Free' : rupees(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#DDDCD4] pt-1.5 font-display text-[15px] font-bold">
              <dt>Total</dt>
              <dd className="tabular-nums">{rupees(total)}</dd>
            </div>
          </dl>

          <button
            disabled={!cardValid}
            onClick={() => setView('done')}
            className={`w-full rounded-full py-3 text-[14px] font-semibold transition-colors ${
              cardValid ? 'bg-[#1F8F4E] text-white hover:bg-[#177A41]' : 'cursor-not-allowed bg-[#E5E3DC] text-[#A8B2AD]'
            }`}
          >
            {method === 'cod' ? `Place order — ${rupees(total)}` : `Pay ${rupees(total)}`}
          </button>
        </div>
      </div>
    )
  }

  if (view === 'cart') {
    return (
      <div className="proto-screen">
        <Header back={() => setView('shop')} title="Your bag" />
        <div className="p-5">
          {lines.length === 0 ? (
            <p className="py-16 text-center text-[13.5px] text-[#5A6D68]">Your bag is empty.</p>
          ) : (
            <>
              <ul className="divide-y divide-[#E5E3DC]">
                {lines.map((l) => (
                  <li key={l.key} className="flex items-center gap-3 py-3">
                    <span className="h-16 w-14 shrink-0 overflow-hidden rounded-lg">
                      <ProductArt kind={l.kind} tone={l.tone} label={l.name} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold">{l.name}</span>
                      <span className="block text-[11.5px] text-[#5A6D68]">Size {l.size}</span>
                      <span className="mt-1 block text-[12.5px] tabular-nums">{rupees(l.price)}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2 rounded-full border border-[#E5E3DC] px-2 py-1">
                      <button onClick={() => add(l, l.size, -1)} aria-label="One fewer"><Minus size={12} /></button>
                      <span className="w-4 text-center text-[12.5px] font-semibold">{l.qty}</span>
                      <button onClick={() => add(l, l.size, 1)} aria-label="One more"><Plus size={12} /></button>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 rounded-xl bg-[#F1F0EA] p-4">
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#5A6D68]">Subtotal</span>
                  <span className="tabular-nums">{rupees(subtotal)}</span>
                </div>
                <p className="mt-1.5 text-[11.5px] text-[#5A6D68]">
                  {delivery === 0
                    ? 'Delivery is free on this order.'
                    : `Spend ${rupees(5000 - subtotal)} more for free delivery.`}
                </p>
              </div>

              <button
                onClick={() => setView('pay')}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D211E] py-3 text-[14px] font-semibold text-white"
              >
                Checkout <ChevronRight size={15} />
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  if (view === 'product' && active) {
    const p = active
    return (
      <div className="proto-screen">
        <Header back={() => setView('shop')} />
        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
          <div className="h-52 overflow-hidden rounded-xl sm:h-64">
            <ProductArt kind={p.kind} tone={p.tone} label={p.name} />
          </div>
          <div>
            <p className="text-[11.5px] text-[#5A6D68]">{p.cat}</p>
            <h3 className="mt-1 font-display text-[18px] font-bold leading-tight">{p.name}</h3>
            <div className="mt-1.5 flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < Math.round(p.rating) ? 'fill-[#EFA034] text-[#EFA034]' : 'text-[#DDDCD4]'}
                />
              ))}
              <span className="ml-1 text-[11.5px] text-[#5A6D68]">{p.rating}</span>
            </div>
            <p className="mt-3 font-display text-[19px] font-bold">{rupees(p.price)}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-[#5A6D68]">{p.blurb}</p>

            <p className="mt-4 text-[12.5px] font-semibold">Size</p>
            <div className="mt-2 flex gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-9 w-10 rounded-lg border text-[12.5px] font-semibold transition-colors ${
                    size === s ? 'border-[#0D211E] bg-[#0D211E] text-white' : 'border-[#E5E3DC]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {p.stock <= 5 && (
              <p className="mt-2 text-[11.5px] font-medium text-[#8E3A1E]">Only {p.stock} left</p>
            )}

            <button
              onClick={() => { add(p, size); setView('cart') }}
              className="mt-4 w-full rounded-full bg-[#0D211E] py-2.5 text-[13.5px] font-semibold text-white"
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="proto-screen">
      <Header />

      <div className="relative h-32 overflow-hidden sm:h-40">
        <StoreBanner />
        <div className="absolute inset-0 flex flex-col justify-center px-5 text-white">
          <p className="text-[11px] tracking-wider opacity-80">Winter 2026</p>
          <p className="mt-1 max-w-[16ch] font-display text-[19px] font-extrabold leading-tight sm:text-[22px]">
            Shawls and kurtas, made to last
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-[#E5E3DC] px-5 py-3">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
              cat === c ? 'bg-[#0D211E] text-white' : 'bg-[#F1F0EA] text-[#3A4F4A]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3">
        {shown.map((p) => (
          <button
            key={p.id}
            onClick={() => { setActive(p); setSize('M'); setView('product') }}
            className="group text-left"
          >
            <span className="block h-28 overflow-hidden rounded-lg sm:h-32">
              <ProductArt kind={p.kind} tone={p.tone} label={p.name} />
            </span>
            <span className="mt-2.5 block text-[13px] font-semibold leading-snug">{p.name}</span>
            <span className="mt-0.5 block text-[12.5px] text-[#5A6D68]">{rupees(p.price)}</span>
          </button>
        ))}
      </div>

      {count > 0 && (
        <div className="sticky bottom-0 border-t border-[#E5E3DC] bg-white px-5 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] text-[#5A6D68]">{count} item{count === 1 ? '' : 's'}</p>
              <p className="font-display text-[15px] font-bold tabular-nums">{rupees(subtotal)}</p>
            </div>
            <button
              onClick={() => setView('cart')}
              className="rounded-full bg-[#1F8F4E] px-5 py-2.5 text-[13.5px] font-semibold text-white"
            >
              View bag
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
