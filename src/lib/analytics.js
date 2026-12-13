// Optional Google Analytics 4.
//
// Nothing loads unless VITE_GA_ID is set at build time (see .env.example), so
// the site works the same with analytics switched off.

export const GA_ID = import.meta.env.VITE_GA_ID || ''

let started = false

/** Inject the gtag script once, in the browser only. */
export function initAnalytics() {
  if (started || !GA_ID || typeof window === 'undefined') return
  started = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag expects the real `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)
}

/** Send a GA4 event. A no-op when analytics is off. */
export function trackEvent(name, params = {}) {
  if (!GA_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}
