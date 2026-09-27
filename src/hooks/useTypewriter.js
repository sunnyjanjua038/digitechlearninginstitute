import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Types `text` out one character at a time.
 * Returns the visible slice and whether it has finished.
 *
 * If the visitor prefers reduced motion the whole string appears at once.
 */
export default function useTypewriter(text, { speed = 18, startDelay = 400 } = {}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setIndex(text.length)
      return
    }

    setIndex(0)
    let frame
    let i = 0

    const start = setTimeout(() => {
      frame = setInterval(() => {
        i += 1
        setIndex(i)
        if (i >= text.length) clearInterval(frame)
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(start)
      clearInterval(frame)
    }
  }, [text, speed, startDelay])

  return { typed: text.slice(0, index), done: index >= text.length }
}
