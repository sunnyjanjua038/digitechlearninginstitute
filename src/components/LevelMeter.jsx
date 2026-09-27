/**
 * Three bars showing how demanding a course is (1–3).
 * This encodes real information about the catalogue, which is why it earns
 * its place next to the course title.
 */
export default function LevelMeter({ rank = 1, label, dark = false }) {
  return (
    <span className="inline-flex items-center gap-2" title={label}>
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[3px] rounded-full transition-colors duration-300 ${
              i === 0 ? 'h-2' : i === 1 ? 'h-3' : 'h-4'
            } ${
              i < rank
                ? 'bg-brand-blue'
                : dark
                  ? 'bg-white/20'
                  : 'bg-line'
            }`}
          />
        ))}
      </span>
      {label && (
        <span className={`text-[13px] font-medium ${dark ? 'text-ink-300' : 'text-ink-500'}`}>
          {label}
        </span>
      )}
    </span>
  )
}
