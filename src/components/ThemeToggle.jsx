import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme.jsx'

// The icons switch with the `dark` class on <html> (set before first paint),
// not with React state, so pre-rendered HTML always matches on hydration.
export default function ThemeToggle({ className = '' }) {
  const { toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      className={`relative flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white/80 transition-colors hover:border-brand-blue hover:text-brand-blue ${className}`}
    >
      <Sun
        size={17}
        className="absolute -rotate-90 scale-50 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100"
      />
      <Moon
        size={17}
        className="absolute rotate-0 scale-100 opacity-100 transition-all duration-300 dark:rotate-90 dark:scale-50 dark:opacity-0"
      />
    </button>
  )
}
