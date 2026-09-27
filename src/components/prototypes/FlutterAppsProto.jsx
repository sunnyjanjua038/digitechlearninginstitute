import { useState } from 'react'
import {
  Plus, Check, Trash2, CloudSun, CloudRain, Sun, Wind, Droplets,
  ShoppingCart, Minus, Smartphone,
} from 'lucide-react'

/* --------------------------------------------------------------- app one */
function TaskApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Finish Dart null safety exercise', done: true },
    { id: 2, text: 'Build the login screen', done: false },
    { id: 3, text: 'Wire up the API service', done: false },
  ])
  const [draft, setDraft] = useState('')

  const left = tasks.filter((t) => !t.done).length

  const addTask = () => {
    const text = draft.trim()
    if (!text) return
    setTasks((t) => [...t, { id: Date.now(), text, done: false }])
    setDraft('')
  }

  return (
    <div className="flex h-full flex-col bg-[#F7F7FB]">
      <div className="bg-[#1B5E8C] px-5 pb-5 pt-6 text-white">
        <p className="text-[11px] opacity-75">Tuesday, 15 September</p>
        <h4 className="mt-0.5 font-display text-[19px] font-bold">My tasks</h4>
        <p className="mt-1 text-[12px] opacity-80">{left} still to do</p>
      </div>

      <ul className="flex-1 space-y-2 overflow-y-auto p-4">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
          >
            <button
              onClick={() => setTasks((list) => list.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
              aria-label={t.done ? 'Mark as not done' : 'Mark as done'}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                t.done ? 'border-[#1B5E8C] bg-[#1B5E8C]' : 'border-[#C6CCD4]'
              }`}
            >
              {t.done && <Check size={11} className="text-white" strokeWidth={3.5} />}
            </button>
            <span className={`flex-1 text-[13px] ${t.done ? 'text-[#9AA2AD] line-through' : 'text-[#26313D]'}`}>
              {t.text}
            </span>
            <button
              onClick={() => setTasks((list) => list.filter((x) => x.id !== t.id))}
              aria-label="Delete task"
              className="text-[#C6CCD4] transition-colors hover:text-[#D2603A]"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2 border-t border-[#E6E8ED] bg-white p-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a task"
          aria-label="New task"
          className="flex-1 rounded-full bg-[#F0F2F6] px-4 py-2.5 text-[13px] outline-none"
        />
        <button
          onClick={addTask}
          aria-label="Add"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1B5E8C] text-white"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- app two */
const CITIES = {
  Kamalia: { temp: 34, label: 'Sunny', icon: Sun, wind: 11, humidity: 38, days: [34, 36, 33, 31, 30] },
  Lahore: { temp: 29, label: 'Light rain', icon: CloudRain, wind: 18, humidity: 72, days: [29, 27, 28, 31, 32] },
  Murree: { temp: 17, label: 'Cloudy', icon: CloudSun, wind: 24, humidity: 81, days: [17, 15, 16, 18, 19] },
}
const DAY_NAMES = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function WeatherApp() {
  const [city, setCity] = useState('Kamalia')
  const w = CITIES[city]
  const Icon = w.icon
  const max = Math.max(...w.days)

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#2B6CB0] to-[#1A365D] text-white">
      <div className="flex gap-1.5 overflow-x-auto p-3">
        {Object.keys(CITIES).map((c) => (
          <button
            key={c}
            onClick={() => setCity(c)}
            className={`shrink-0 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors ${
              city === c ? 'bg-white text-[#1A365D]' : 'bg-white/15 text-white/80'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <Icon size={58} className="opacity-90" strokeWidth={1.4} />
        <p className="mt-4 font-display text-[46px] font-bold leading-none">{w.temp}°</p>
        <p className="mt-1.5 text-[13px] opacity-80">{w.label} in {city}</p>

        <div className="mt-5 flex gap-5 text-[11.5px] opacity-80">
          <span className="flex items-center gap-1.5"><Wind size={13} /> {w.wind} km/h</span>
          <span className="flex items-center gap-1.5"><Droplets size={13} /> {w.humidity}%</span>
        </div>
      </div>

      <div className="border-t border-white/15 p-4">
        <div className="flex items-end justify-between gap-2">
          {w.days.map((t, i) => (
            <div key={DAY_NAMES[i]} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="text-[11px] opacity-70">{t}°</span>
              <span
                className="w-full rounded-t bg-white/35 transition-all duration-500"
                style={{ height: `${(t / max) * 48 + 8}px` }}
              />
              <span className="text-[10.5px] opacity-60">{DAY_NAMES[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- app three */
const ITEMS = [
  { id: 1, name: 'Chicken Karahi', price: 1450, tone: '#E8A33D' },
  { id: 2, name: 'Beef Biryani', price: 550, tone: '#C4552F' },
  { id: 3, name: 'Seekh Kebab', price: 380, tone: '#8B6B3D' },
  { id: 4, name: 'Garlic Naan', price: 90, tone: '#D9C08A' },
]

function ShopApp() {
  const [cart, setCart] = useState({})
  const total = Object.entries(cart).reduce(
    (s, [id, q]) => s + ITEMS.find((i) => i.id === Number(id)).price * q, 0,
  )
  const count = Object.values(cart).reduce((a, b) => a + b, 0)

  return (
    <div className="flex h-full flex-col bg-[#FBF9F6]">
      <div className="bg-[#16302B] px-5 pb-4 pt-6 text-white">
        <h4 className="font-display text-[18px] font-bold">Kamalia Kitchen</h4>
        <p className="mt-0.5 text-[11.5px] opacity-70">Delivering until 11pm</p>
      </div>

      <ul className="flex-1 space-y-2.5 overflow-y-auto p-4">
        {ITEMS.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <span className="h-12 w-12 shrink-0 rounded-lg" style={{ background: i.tone }} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-[#26313D]">{i.name}</span>
              <span className="block text-[12px] text-[#7C8A85]">Rs {i.price}</span>
            </span>
            {cart[i.id] ? (
              <span className="flex shrink-0 items-center gap-2 rounded-full bg-[#16302B] px-2 py-1 text-white">
                <button onClick={() => setCart((c) => ({ ...c, [i.id]: Math.max(0, c[i.id] - 1) }))} aria-label="One fewer">
                  <Minus size={12} />
                </button>
                <span className="w-3 text-center text-[12px] font-semibold">{cart[i.id]}</span>
                <button onClick={() => setCart((c) => ({ ...c, [i.id]: c[i.id] + 1 }))} aria-label="One more">
                  <Plus size={12} />
                </button>
              </span>
            ) : (
              <button
                onClick={() => setCart((c) => ({ ...c, [i.id]: 1 }))}
                className="shrink-0 rounded-full border border-[#16302B] px-3 py-1.5 text-[11.5px] font-semibold text-[#16302B]"
              >
                Add
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="border-t border-[#E8E4DC] bg-white p-3.5">
        <button
          disabled={!count}
          className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-[13px] font-semibold transition-colors ${
            count ? 'bg-[#16302B] text-white' : 'bg-[#EDEAE3] text-[#B2B8B4]'
          }`}
        >
          <ShoppingCart size={14} />
          {count ? `Place order — Rs ${total.toLocaleString('en-PK')}` : 'Your cart is empty'}
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- the frame */
const APPS = [
  { id: 'tasks', name: 'Task manager', Comp: TaskApp, note: 'setState, list rendering, local storage' },
  { id: 'weather', name: 'Weather', Comp: WeatherApp, note: 'REST API calls, futures, async widgets' },
  { id: 'shop', name: 'Food ordering', Comp: ShopApp, note: 'Shared cart state, Provider, theming' },
]

export default function FlutterAppsProto() {
  const [appId, setAppId] = useState('tasks')
  const app = APPS.find((a) => a.id === appId)
  const Comp = app.Comp

  return (
    <div className="proto-screen p-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {APPS.map((a) => (
          <button
            key={a.id}
            onClick={() => setAppId(a.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              appId === a.id ? 'bg-[#0D211E] text-white' : 'bg-[#F1F0EA] text-[#3A4F4A]'
            }`}
          >
            <Smartphone size={13} />
            {a.name}
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-[12.5px] text-[#5A6D68]">
        Built with: {app.note}
      </p>

      {/* phone shell */}
      <div className="mx-auto mt-5 w-[270px]">
        <div className="relative rounded-[2rem] border-[9px] border-[#15201E] bg-[#15201E] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]">
          <span className="absolute left-1/2 top-0 z-10 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-[#15201E]" />
          <div key={appId} className="h-[440px] overflow-hidden rounded-[1.4rem] bg-white">
            <Comp />
          </div>
        </div>
        <p className="mt-3 text-center text-[11.5px] text-[#8B9994]">
          One Dart codebase, runs on Android and iOS
        </p>
      </div>
    </div>
  )
}
