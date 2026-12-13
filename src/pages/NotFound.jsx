import { Link } from 'react-router-dom'
import TerminalWindow from '../components/TerminalWindow.jsx'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-navy-900 bg-grid-glow px-6 py-20">
      <Seo title="Page not found | DigiTech" description="That page is not here. The link may be old, or the page may have moved." noindex />
      <div className="w-full max-w-md text-center">
        <TerminalWindow title="digitech — router.js" className="text-left">
          <pre className="whitespace-pre-wrap break-words">
<span className="text-brand-blue">404</span>{' — no route matched\n'}
<span className="text-ink-300/40">{'// try the courses page instead'}</span>
          </pre>
        </TerminalWindow>
        <h1 className="mt-8 font-display text-[1.6rem] font-bold text-white">
          That page isn&rsquo;t here
        </h1>
        <p className="mt-3 text-[15px] text-ink-300">
          The link may be old, or the page may have moved.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/services" className="btn-secondary-dark">See services &amp; prices</Link>
        </div>
      </div>
    </section>
  )
}
