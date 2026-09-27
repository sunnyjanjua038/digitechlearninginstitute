import { useMemo, useState } from 'react'
import { Search, Plus, Minus, AlertTriangle, Receipt } from 'lucide-react'

const START = [
  { id: 1, name: 'Sunflower Oil 5L', sku: 'OIL-5L', price: 2450, stock: 18, low: 10 },
  { id: 2, name: 'Basmati Rice 10kg', sku: 'RIC-10', price: 4200, stock: 6, low: 8 },
  { id: 3, name: 'Tea Leaves 950g', sku: 'TEA-950', price: 1850, stock: 24, low: 10 },
  { id: 4, name: 'Sugar 50kg Bag', sku: 'SUG-50', price: 9600, stock: 3, low: 5 },
  { id: 5, name: 'Wheat Flour 20kg', sku: 'FLR-20', price: 3100, stock: 41, low: 15 },
]

const rupees = (n) => 'Rs ' + n.toLocaleString('en-PK')

export default function ManagementProto() {
  const [items, setItems] = useState(START)
  const [query, setQuery] = useState('')
  const [bill, setBill] = useState({})

  const shown = useMemo(
    () => items.filter((i) => (i.name + i.sku).toLowerCase().includes(query.toLowerCase())),
    [items, query],
  )
  const lowCount = items.filter((i) => i.stock <= i.low).length
  const billLines = Object.entries(bill)
    .map(([id, q]) => ({ ...items.find((i) => i.id === Number(id)), q }))
    .filter((l) => l.q > 0)
  const billTotal = billLines.reduce((s, l) => s + l.price * l.q, 0)

  const sell = (item, by) => {
    if (by > 0 && item.stock <= 0) return
    setItems((list) =>
      list.map((i) => (i.id === item.id ? { ...i, stock: i.stock - by } : i)),
    )
    setBill((b) => ({ ...b, [item.id]: Math.max(0, (b[item.id] || 0) + by) }))
  }

  return (
    <div className="p-4 text-ink-900 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-[16px] font-bold">Stock and billing</h3>
        {lowCount > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8552E]/12 px-3 py-1 text-[12px] font-semibold text-[#8E3A1E]">
            <AlertTriangle size={12} /> {lowCount} item{lowCount === 1 ? '' : 's'} low on stock
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-line px-3 py-2">
        <Search size={14} className="shrink-0 text-ink-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or SKU"
          className="w-full bg-transparent text-[13.5px] outline-none"
        />
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-line">
        <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-3 border-b border-line bg-mist/60 px-4 py-2 text-[11.5px] font-medium text-ink-500 sm:grid">
          <span>Item</span><span>Price</span><span>Stock</span><span>Sell</span>
        </div>
        <div className="divide-y divide-line">
          {shown.map((i) => (
            <div key={i.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[1fr_auto_auto_auto]">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold">{i.name}</p>
                <p className="font-mono text-[11px] text-ink-500">{i.sku}</p>
              </div>
              <span className="hidden text-[13px] tabular-nums sm:block">{rupees(i.price)}</span>
              <span
                className={`hidden rounded-full px-2 py-0.5 text-center text-[12px] font-semibold tabular-nums sm:block ${
                  i.stock <= i.low ? 'bg-[#C8552E]/12 text-[#8E3A1E]' : 'bg-mist text-ink-700'
                }`}
              >
                {i.stock}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => sell(i, -1)}
                  disabled={!bill[i.id]}
                  aria-label={`Return one ${i.name}`}
                  className="rounded-md border border-line p-1 disabled:opacity-30"
                >
                  <Minus size={12} />
                </button>
                <span className="w-4 text-center text-[12.5px] font-semibold tabular-nums">{bill[i.id] || 0}</span>
                <button
                  onClick={() => sell(i, 1)}
                  disabled={i.stock <= 0}
                  aria-label={`Sell one ${i.name}`}
                  className="rounded-md border border-line p-1 disabled:opacity-30"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <p className="px-4 py-6 text-center text-[13px] text-ink-500">
              Nothing matches &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line bg-mist/40 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-700">
            <Receipt size={14} /> Current bill
          </span>
          <span className="font-display text-[16px] font-bold tabular-nums">{rupees(billTotal)}</span>
        </div>
        <p className="mt-1 text-[11.5px] text-ink-500">
          Selling an item reduces its stock count immediately — that is the whole point of the system.
        </p>
      </div>
    </div>
  )
}
