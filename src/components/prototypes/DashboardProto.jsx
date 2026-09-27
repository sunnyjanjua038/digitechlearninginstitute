import { useState } from 'react'
import {
  LayoutDashboard, Package, Users, TrendingUp, TrendingDown, Search,
} from 'lucide-react'

const RANGES = {
  '7 days': { sales: 184000, orders: 62, customers: 41, change: 12.4, bars: [38, 52, 44, 61, 49, 72, 66] },
  '30 days': { sales: 742000, orders: 248, customers: 163, change: -3.1, bars: [55, 48, 62, 58, 71, 64, 59] },
  '90 days': { sales: 2140000, orders: 701, customers: 455, change: 18.9, bars: [30, 41, 47, 55, 63, 70, 84] },
}

const ORDERS = [
  { id: '#1042', name: 'Bilal Khan', city: 'Lahore', amount: 5200, status: 'Shipped' },
  { id: '#1041', name: 'Ayesha Malik', city: 'Karachi', amount: 3450, status: 'Packing' },
  { id: '#1040', name: 'Usman Tariq', city: 'Faisalabad', amount: 8900, status: 'Delivered' },
  { id: '#1039', name: 'Hira Shah', city: 'Kamalia', amount: 2150, status: 'Delivered' },
  { id: '#1038', name: 'Zain Abbas', city: 'Multan', amount: 6400, status: 'Cancelled' },
]

const STATUS_STYLE = {
  Shipped: 'bg-[#EFA034]/20 text-[#7A4D08]',
  Packing: 'bg-[#34C2A4]/20 text-[#0E6B57]',
  Delivered: 'bg-[#1F8F4E]/15 text-[#146336]',
  Cancelled: 'bg-[#C8552E]/15 text-[#8E3A1E]',
}

const rupees = (n) => 'Rs ' + n.toLocaleString('en-PK')

export default function DashboardProto() {
  const [range, setRange] = useState('7 days')
  const [tab, setTab] = useState('Orders')
  const d = RANGES[range]
  const up = d.change >= 0

  return (
    <div className="flex min-h-[420px] text-ink-900">
      {/* sidebar */}
      <aside className="hidden w-44 shrink-0 border-r border-line bg-mist/50 p-4 sm:block">
        <p className="font-display text-[15px] font-bold">Sharif Traders</p>
        <nav className="mt-5 space-y-1">
          {[
            { label: 'Overview', icon: LayoutDashboard },
            { label: 'Orders', icon: Package },
            { label: 'Customers', icon: Users },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setTab(item.label === 'Overview' ? 'Orders' : item.label)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                item.label === 'Overview' ? 'bg-ink-900 text-white' : 'text-ink-500 hover:bg-line/60'
              }`}
            >
              <item.icon size={15} />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1 p-4 sm:p-5">
        {/* range picker */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-[17px] font-bold">Overview</h3>
          <div className="inline-flex rounded-full bg-mist p-1">
            {Object.keys(RANGES).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors ${
                  range === r ? 'bg-white text-ink-900 shadow-card' : 'text-ink-500'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* stat cards */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'Sales', value: rupees(d.sales) },
            { label: 'Orders', value: d.orders },
            { label: 'Customers', value: d.customers },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-line p-3">
              <p className="text-[12px] text-ink-500">{s.label}</p>
              <p className="mt-1 font-display text-[15px] font-bold leading-tight sm:text-[17px]">{s.value}</p>
            </div>
          ))}
        </div>

        {/* chart */}
        <div className="mt-4 rounded-xl border border-line p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-ink-700">Sales trend</p>
            <span
              className={`inline-flex items-center gap-1 text-[12.5px] font-semibold ${
                up ? 'text-[#146336]' : 'text-[#8E3A1E]'
              }`}
            >
              {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {up ? '+' : ''}{d.change}%
            </span>
          </div>
          <div className="mt-4 flex h-24 items-end gap-1.5">
            {d.bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-[#34C2A4] transition-all duration-500 ease-out"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* table */}
        <div className="mt-4 rounded-xl border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <p className="text-[13px] font-medium text-ink-700">Recent {tab.toLowerCase()}</p>
            <Search size={14} className="text-ink-500" />
          </div>
          <div className="divide-y divide-line">
            {ORDERS.map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{o.name}</p>
                  <p className="text-[11.5px] text-ink-500">{o.id} · {o.city}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[13px] tabular-nums">{rupees(o.amount)}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[o.status]}`}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
