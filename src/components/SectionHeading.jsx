export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 ${centered ? 'justify-center' : ''} ${dark ? '!text-brand-cyan' : ''}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-[1.9rem] font-bold leading-[1.1] sm:text-[2.4rem] ${
          dark ? '!text-white' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-[62ch] text-[17px] leading-relaxed ${centered ? 'mx-auto' : ''} ${dark ? 'text-ink-300' : 'text-ink-500'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
