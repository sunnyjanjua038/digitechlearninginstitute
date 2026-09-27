import { useState } from 'react'
import { Monitor, Smartphone, RotateCcw } from 'lucide-react'

/**
 * Wraps a prototype in browser chrome, with a desktop/phone toggle.
 * `key` on the inner wrapper is bumped by the reset button so the prototype
 * remounts and returns to its starting state.
 */
export default function DeviceFrame({ url = 'example.pk', children, onReset }) {
  const [mobile, setMobile] = useState(false)

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-md border border-line bg-surface p-1">
          <button
            type="button"
            onClick={() => setMobile(false)}
            aria-pressed={!mobile}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
              !mobile ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900'
            }`}
          >
            <Monitor size={15} /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setMobile(true)}
            aria-pressed={mobile}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
              mobile ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900'
            }`}
          >
            <Smartphone size={15} /> Phone
          </button>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            <RotateCcw size={14} /> Reset
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-clay/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-blue/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-mint/70" />
          <span className="ml-3 truncate rounded-full bg-surface px-3 py-1 font-mono text-[11px] text-ink-500">
            {url}
          </span>
        </div>

        {/* viewport */}
        <div className="bg-mist/40 p-3 sm:p-5">
          <div
            className={`mx-auto overflow-hidden rounded-xl bg-white transition-all duration-500 ease-out ${
              mobile ? 'max-w-[360px] ring-8 ring-ink-900/85' : 'max-w-full'
            }`}
          >
            <div className="max-h-[560px] overflow-y-auto">{children}</div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[13px] text-ink-500">
        This is a live prototype — click around inside it.
      </p>
    </div>
  )
}
