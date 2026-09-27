import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'

/**
 * Motion here answers the visitor's tap: the panel measures its own content
 * and animates to that height, so you can see what opened and what closed.
 */
export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)
  const panels = useRef([])

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.q}>
            <h3>
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-mist/60"
                aria-expanded={isOpen}
              >
                <span className="font-display text-[1.05rem] font-semibold">{item.q}</span>
                <Plus
                  size={19}
                  className={`shrink-0 text-brand-blueDark transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              ref={(el) => { panels.current[i] = el }}
              className="overflow-hidden transition-[height,opacity] duration-300 ease-out"
              style={{
                height: isOpen ? `${panels.current[i]?.scrollHeight ?? 400}px` : '0px',
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-500">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
