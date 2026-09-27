export default function Logo({ variant = 'dark', className = '' }) {
  const onDark = variant === 'dark'

  return (
    <span className={`group flex items-center gap-3 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill={onDark ? '#103B35' : '#0A2E29'} />
        {/* the D of DigiTech, drawn as an open bracket — a thing under construction */}
        <path d="M13 11h5.5a9 9 0 0 1 0 18H13" stroke="#E9A13B" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M13 20h5" stroke="#E9A13B" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="28.5" cy="20" r="2.2" fill="#F2BC63" />
      </svg>
      <span className="leading-none">
        <span
          className={`block font-display text-[17px] font-bold tracking-tight ${
            onDark ? 'text-white' : 'text-ink-900'
          }`}
        >
          DigiTech
        </span>
        <span className={`mt-1 block text-[11px] font-medium ${onDark ? 'text-ink-300/80' : 'text-ink-500'}`}>
          Learning Institute
        </span>
      </span>
    </span>
  )
}
