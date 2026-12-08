import { asset } from '../lib/paths.js'
import { fontStyle, GREEN } from '../lib/theme.js'

const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th')

// "Sip. Stamp. Repeat" stamp card from the Figma file: grey card rotated 4° (Rectangle 225), lime outline
// card (Rectangle 459), 8 dark circles (Ellipse 4–27) with tennis-ball stamps for collected visits, Ash sticker.
// Figma size 672 x 370.6 (+ the rotated corner); `scale` resizes it. Positions below are in the card's own
// (rotated) coordinates, measured from the Figma layers.
const COLS = [83.9, 226.7, 370.7, 512.3]
const ROWS = [142, 261]
const TOP = 47 // room for the rotated card's top-right corner

export default function StampCard({ x, y, stamps = 0, scale = 1 }) {
  const s = scale
  const next = Math.min(stamps + 1, 9)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 690 * s, height: (TOP + 400) * s }} role="img" aria-label={`${stamps} of 8 stamps collected`}>
      <div style={{ position: 'absolute', left: 11 * s, top: (TOP - 21.9) * s, width: 672 * s, height: 370.6 * s, borderRadius: 99.7 * s, boxShadow: `inset 0 0 0 ${5.7 * s}px #aed138` }} />
      <div style={{ position: 'absolute', left: 0, top: TOP * s, width: 672 * s, height: 370.6 * s, borderRadius: 99.7 * s, background: '#d9d9d9', transform: 'rotate(-4deg)', transformOrigin: '0 0' }}>
        <p style={{ position: 'absolute', left: 105.4 * s, top: 14.1 * s, margin: 0, ...fontStyle('Bebas Neue|Regular', 62.4 * s), color: GREEN, lineHeight: 'normal', whiteSpace: 'nowrap' }}>Sip. Stamp. Repeat</p>
        <p style={{ position: 'absolute', left: 105.4 * s, top: 86 * s, margin: 0, ...fontStyle('Poppins|Regular', 27.2 * s), fontStyle: 'italic', color: '#000000', lineHeight: 'normal', whiteSpace: 'nowrap' }}>{stamps >= 8 ? 'your next sip is on us!' : `your ${ordinal(next)} on us`}</p>
        {ROWS.map((ry, r) => COLS.map((cx, c) => {
          const i = r * 4 + c
          return (
            <div key={i} style={{ position: 'absolute', left: cx * s, top: ry * s, width: 81.6 * s, height: 81.6 * s, borderRadius: '50%', background: GREEN }}>
              {i < stamps && <img src={asset('273:540')} alt="" style={{ position: 'absolute', left: 7.4 * s, top: 7.4 * s, width: 66.8 * s, height: 66.8 * s, animation: 'pp-stamp .45s ease both', animationDelay: `${i * 0.06}s` }} />}
            </div>
          )
        }))}
      </div>
      <img src={asset('273:557')} alt="" style={{ position: 'absolute', left: 492.6 * s, top: (TOP - 23.3) * s, width: 108 * s, height: 107 * s, transform: 'rotate(-2.1deg)' }} />
    </div>
  )
}
