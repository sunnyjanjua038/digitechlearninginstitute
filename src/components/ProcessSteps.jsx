import Reveal from './Reveal.jsx'

/**
 * A genuine sequence, so it is numbered and connected.
 */
export default function ProcessSteps({ steps }) {
  return (
    <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 90} className="relative">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] font-mono text-[12px] font-semibold text-brand-cyan">
            {i + 1}
          </span>
          <h3 className="mt-4 font-display text-[1.1rem] font-bold text-white">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-300">{step.text}</p>
          {i < steps.length - 1 && (
            <span
              className="absolute left-11 top-[18px] hidden h-px w-[calc(100%-3.5rem)] bg-white/15 lg:block"
              aria-hidden="true"
            />
          )}
        </Reveal>
      ))}
    </ol>
  )
}
