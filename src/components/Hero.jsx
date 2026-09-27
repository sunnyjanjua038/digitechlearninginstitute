import { Link } from 'react-router-dom'
import TerminalWindow from './TerminalWindow.jsx'
import useTypewriter from '../hooks/useTypewriter.js'

const SNIPPET = `// admissions.js — DigiTech Learning Institute

const student = {
  from: "anywhere in Pakistan",
  device: "a laptop, or a decent phone",
  experience: 0,
};

async function enrol(student) {
  await learn(["HTML", "CSS", "JavaScript", "React"]);
  await build(3); // real projects, not tutorials
  return "ready to take paid work";
}`

const stack = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind',
  'Node.js', 'C#', '.NET', 'SQL', 'Git', 'GitHub', 'REST APIs', 'Bootstrap',
]

// Small syntax highlighter so the typed code reads like an editor.
function highlight(line) {
  const parts = line.split(/(\/\/.*$|"[^"]*"|\b(?:const|let|async|function|return|await)\b)/g)
  return parts.map((part, i) => {
    if (!part) return null
    if (part.startsWith('//')) return <span key={i} className="text-ink-300/35">{part}</span>
    if (part.startsWith('"')) return <span key={i} className="text-brand-mint">{part}</span>
    if (/^(const|let|async|function|return|await)$/.test(part)) {
      return <span key={i} className="text-brand-blue">{part}</span>
    }
    return <span key={i}>{part}</span>
  })
}

export default function Hero() {
  const { typed, done } = useTypewriter(SNIPPET, { speed: 14, startDelay: 650 })
  const lines = typed.split('\n')

  return (
    <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
      <div className="container-px mx-auto grid max-w-content grid-cols-1 items-center gap-14 section-y lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <div>
          <p className="eyebrow mb-6 animate-riseIn !text-brand-cyan">
            Coding classes and software builds, from Kamalia
          </p>

          <h1 className="font-display text-[2.6rem] font-extrabold leading-[0.98] text-white sm:text-[3.5rem] lg:text-[4rem]">
            <span className="block animate-riseIn [animation-delay:90ms]">Learn to build</span>
            <span className="block animate-riseIn [animation-delay:200ms]">the software</span>
            <span className="block animate-riseIn text-brand-blue [animation-delay:310ms]">people pay for.</span>
          </h1>

          <p className="mt-7 max-w-[52ch] animate-riseIn text-[17px] leading-relaxed text-ink-300 [animation-delay:430ms] sm:text-lg">
            We teach practical coding online — HTML and CSS through to React, C#, .NET and
            SQL. And we build the real thing too: business websites, Shopify stores, online
            shops and custom software. Same developer, both sides of the desk.
          </p>

          <div className="mt-9 flex animate-riseIn flex-col gap-3 [animation-delay:540ms] sm:flex-row">
            <Link to="/courses" className="btn-primary">
              See the courses
            </Link>
            <Link to="/services" className="btn-secondary-dark">
              Get a website built
            </Link>
          </div>
        </div>

        <div className="animate-riseIn [animation-delay:380ms]">
          <TerminalWindow title="digitech — admissions.js">
            <pre className="min-h-[19rem] whitespace-pre-wrap break-words sm:min-h-[20.5rem]">
              {lines.map((line, i) => (
                <span key={i} className="block">
                  {highlight(line)}
                  {i === lines.length - 1 && (
                    <span
                      className={`ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-brand-blue ${
                        done ? 'animate-blink' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </span>
              ))}
            </pre>
          </TerminalWindow>
        </div>
      </div>

      {/* The stack you will actually touch, moving past like a ticker */}
      <div className="border-t border-white/10 py-4">
        <div className="mask-fade-x flex overflow-hidden">
          <ul className="flex shrink-0 animate-marquee items-center gap-8 pr-8" aria-label="Technologies taught at DigiTech">
            {[...stack, ...stack].map((item, i) => (
              <li key={`${item}-${i}`} className="flex shrink-0 items-center gap-8">
                <span className="font-mono text-[13px] text-ink-300/70">{item}</span>
                <span className="h-1 w-1 rounded-full bg-brand-blue/60" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
