/** @type {import('tailwindcss').Config} */

// DigiTech design tokens — "workshop" direction.
// Deep teal-green ground, marigold accent, cool paper.
//
// Every surface/text token is a CSS variable so the site can flip between
// light and dark without duplicating classes. Defined in src/index.css.
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: 'rgb(var(--band-950) / <alpha-value>)',
          900: 'rgb(var(--band-900) / <alpha-value>)',
          800: 'rgb(var(--band-800) / <alpha-value>)',
          700: 'rgb(var(--band-700) / <alpha-value>)',
          600: 'rgb(var(--band-600) / <alpha-value>)',
        },
        ink: {
          900: 'rgb(var(--text-strong) / <alpha-value>)',
          700: 'rgb(var(--text-body) / <alpha-value>)',
          500: 'rgb(var(--text-muted) / <alpha-value>)',
          300: 'rgb(var(--text-on-band) / <alpha-value>)',
        },
        paper: 'rgb(var(--paper) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surface2: 'rgb(var(--surface-2) / <alpha-value>)',
        mist: 'rgb(var(--mist) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',

        // Accents: marigold for learning, mint for services, clay for errors.
        brand: {
          blue: '#EFA034',
          blueDark: 'rgb(var(--accent-on-paper) / <alpha-value>)',
          cyan: '#FFC46B',
          cyanDim: '#9E6410',
          mint: '#34C2A4',
          mintDark: 'rgb(var(--mint-on-paper) / <alpha-value>)',
          clay: '#D2603A',
        },
      },
      maxWidth: {
        // Used by every page container. Without this the layouts stretch
        // edge-to-edge on desktop.
        content: '80rem',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 12% 0%, rgba(239,160,52,0.18), transparent 44%), radial-gradient(circle at 86% 100%, rgba(52,194,164,0.20), transparent 46%)',
      },
      boxShadow: {
        glow: '0 18px 40px -22px rgb(var(--shadow-tint) / 0.45)',
        card: '0 1px 2px rgb(var(--shadow-tint) / 0.05)',
        lift: '0 22px 45px -28px rgb(var(--shadow-tint) / 0.6)',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: 1 }, '50%, 100%': { opacity: 0 } },
        floatSlow: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        riseIn: {
          from: { opacity: 0, transform: 'translateY(18px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        sheen: { from: { transform: 'translateX(-120%)' }, to: { transform: 'translateX(220%)' } },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: 0.55 },
          '70%': { transform: 'scale(1.7)', opacity: 0 },
          '100%': { transform: 'scale(1.7)', opacity: 0 },
        },
      },
      animation: {
        blink: 'blink 1.1s step-start infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        riseIn: 'riseIn .7s cubic-bezier(.22,1,.36,1) both',
        sheen: 'sheen 1.1s ease-out',
        pulseRing: 'pulseRing 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
