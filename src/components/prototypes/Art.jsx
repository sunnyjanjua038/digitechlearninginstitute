/**
 * Artwork for the prototypes, drawn as inline SVG.
 *
 * Deliberately not photographs: these ship with the site, need no network,
 * stay crisp at any size, and re-colour per product without an image pipeline.
 */

function Backdrop({ tone, children, label }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label={label}>
      <rect width="200" height="200" fill={tone.bg} />
      <circle cx="158" cy="44" r="52" fill={tone.accent} opacity="0.35" />
      <circle cx="34" cy="176" r="38" fill={tone.accent} opacity="0.22" />
      {children}
    </svg>
  )
}

const SHAPES = {
  kurta: (t) => (
    <g>
      <path
        d="M70 52 L58 62 L46 88 L62 96 L68 84 L68 156 Q100 164 132 156 L132 84 L138 96 L154 88 L142 62 L130 52 L114 46 Q100 58 86 46 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <path d="M100 58 L100 132" stroke={t.line} strokeWidth="2" opacity="0.55" />
      <path d="M92 66 Q100 74 108 66" stroke={t.line} strokeWidth="2" fill="none" opacity="0.7" />
    </g>
  ),
  shawl: (t) => (
    <g>
      <path
        d="M44 64 Q100 42 156 64 L146 150 Q100 170 54 150 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <path d="M56 88 Q100 72 144 88" stroke={t.line} strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M58 112 Q100 96 142 112" stroke={t.line} strokeWidth="2" fill="none" opacity="0.45" />
      <path d="M60 136 Q100 120 140 136" stroke={t.line} strokeWidth="2" fill="none" opacity="0.3" />
    </g>
  ),
  dupatta: (t) => (
    <g>
      <path
        d="M52 58 Q78 96 60 152 L92 158 Q104 100 88 54 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <path
        d="M112 54 Q96 100 108 158 L140 152 Q122 96 148 58 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round" opacity="0.85"
      />
    </g>
  ),
  shirt: (t) => (
    <g>
      <path
        d="M66 54 L48 70 L40 96 L58 102 L62 90 L62 154 L138 154 L138 90 L142 102 L160 96 L152 70 L134 54 L116 48 L100 66 L84 48 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <path d="M84 48 L100 66 L116 48" fill="none" stroke={t.line} strokeWidth="2.5" />
      <circle cx="100" cy="92" r="2.5" fill={t.line} opacity="0.6" />
      <circle cx="100" cy="112" r="2.5" fill={t.line} opacity="0.6" />
    </g>
  ),
  bag: (t) => (
    <g>
      <path d="M78 74 Q78 46 100 46 Q122 46 122 74" fill="none" stroke={t.line} strokeWidth="4" />
      <path
        d="M56 74 L144 74 L152 156 L48 156 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <rect x="88" y="100" width="24" height="16" rx="3" fill={t.line} opacity="0.35" />
    </g>
  ),
  shoes: (t) => (
    <g>
      <path
        d="M44 128 Q52 92 78 92 L98 112 L142 120 Q158 124 158 138 L158 148 L46 148 Z"
        fill={t.item} stroke={t.line} strokeWidth="2.5" strokeLinejoin="round"
      />
      <path d="M78 96 L92 110 M88 98 L102 114" stroke={t.line} strokeWidth="2.5" opacity="0.6" />
      <rect x="44" y="144" width="114" height="8" rx="4" fill={t.line} opacity="0.5" />
    </g>
  ),
}

/** A product image. `kind` picks the garment, `tone` gives it its colours. */
export function ProductArt({ kind = 'kurta', tone, label = '' }) {
  const shape = SHAPES[kind] || SHAPES.kurta
  return (
    <Backdrop tone={tone} label={label || kind}>
      {shape(tone)}
    </Backdrop>
  )
}

/** Wide banner for the top of the store. */
export function StoreBanner() {
  return (
    <svg viewBox="0 0 600 220" className="h-full w-full" role="img" aria-label="Winter collection banner">
      <rect width="600" height="220" fill="#12322D" />
      <circle cx="486" cy="44" r="118" fill="#EFA034" opacity="0.22" />
      <circle cx="96" cy="206" r="92" fill="#34C2A4" opacity="0.16" />
      <g opacity="0.9">
        <path
          d="M360 96 L350 104 L342 124 L354 130 L358 120 L358 176 Q392 184 426 176 L426 120 L430 130 L442 124 L434 104 L424 96 L412 91 Q392 101 374 91 Z"
          fill="#F0E7D8" stroke="#12322D" strokeWidth="2.5" strokeLinejoin="round"
        />
      </g>
      <g opacity="0.75">
        <path
          d="M470 110 Q506 96 542 110 L536 178 Q506 192 476 178 Z"
          fill="#D8C9AE" stroke="#12322D" strokeWidth="2.5" strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

/** Colour sets used by the store's products. */
export const TONES = {
  ivory: { bg: '#F3EFE6', accent: '#E3D7C2', item: '#FBF8F2', line: '#9E9481' },
  sage: { bg: '#E7EDE4', accent: '#CBDAC6', item: '#DCE7D8', line: '#6E8168' },
  rust: { bg: '#F5E7DE', accent: '#E9C6AE', item: '#E0A882', line: '#9A5E38' },
  charcoal: { bg: '#E8EAEC', accent: '#C9CED3', item: '#4A5157', line: '#2A2F33' },
  plum: { bg: '#EFE8F1', accent: '#D8C8DE', item: '#C4AFCD', line: '#6E5578' },
  olive: { bg: '#EDEDE0', accent: '#D4D6BC', item: '#7C8560', line: '#4A5139' },
}
