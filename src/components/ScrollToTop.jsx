import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * New page: start at the top. A link with a hash (e.g. /#pricing): scroll to
 * that section instead, even when it is clicked again on the same page.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    let tries = 0
    let timer
    const scrollToHash = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (tries++ < 20) {
        // The section may not be rendered yet straight after a route change
        timer = setTimeout(scrollToHash, 50)
      }
    }
    scrollToHash()
    return () => clearTimeout(timer)
  }, [pathname, hash, key])

  return null
}
