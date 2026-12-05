import { asset, fontStyle } from './Frame.jsx'

// Review text taken from the Figma design (Homepage > reviews section)
export const REVIEWS = [
  { name: 'Omar S.', text: 'Clean courts, great lighting at night and booking takes less than a minute.', bold: 'The waitlist got us a slot the same evening.' },
  { name: 'Karim H.', text: 'Booked a court at 9pm and it was ready the second we walked in. Lights, glass and surface are all top level.', bold: 'Best padel night we have had in a long time.' },
  { name: 'Nour A.', text: 'Joined a match as a total beginner and everyone was patient. The coach’s tips after the game were gold.', bold: 'Already booked my next one.' },
]

const GREEN = '#014d3c'
const EASE = 'cubic-bezier(.65,0,.35,1)'
const T = (props) => props.map((p) => `${p} .7s ${EASE}`).join(', ')

// Exact Figma geometry of the three card slots (frame coordinates), and of each element inside a card
const SLOTS = {
  left: { x: 119.7, y: 5755.8, w: 297.5, h: 163.6, op: 0.5, bg: 'rgba(255,255,255,0.72)', z: 1 },
  center: { x: 514.9, y: 5735.8, w: 414.2, h: 203.6, op: 1, bg: '#ffffff', z: 3 },
  right: { x: 1022.6, y: 5755.8, w: 297.5, h: 163.6, op: 0.5, bg: 'rgba(255,255,255,0.72)', z: 1 },
}
const INNER = {
  side: { av: [95.2, -65.6], txt: [49, 22.4, 199.5], fz: 10.4, lh: 15.5, align: 'left', boldW: 134.6, gap: 5.6, pill: [105.6, 112.8, 86.3, 28.3], pfz: 12.4, stars: 0 },
  center: { av: [153.3, -48.4], txt: [34.5, 85.6, 345.1], fz: 13.1, lh: 19.7, align: 'center', boldW: 294, gap: 1.8, pill: [141.5, 189.1, 131.2, 39.3], pfz: 15.2, stars: 1 },
}

function Star({ x }) {
  return <img src={asset('395:671', 'svg')} alt="" style={{ position: 'absolute', left: x, top: 0, width: 17.1, height: 16.2 }} />
}

function Card({ review, slot, onClick }) {
  const s = SLOTS[slot]
  const k = INNER[slot === 'center' ? 'center' : 'side']
  return (
    <article onClick={onClick} className={slot === 'center' ? '' : 'pp-hit'} aria-hidden={slot !== 'center'}
      style={{ position: 'absolute', left: s.x, top: s.y, width: s.w, height: s.h, zIndex: s.z, opacity: s.op, borderRadius: 20.7,
        background: s.bg, boxShadow: '0 20.7px 41.4px 0 rgba(0,38,26,0.28)', cursor: slot === 'center' ? 'default' : 'pointer',
        transition: T(['left', 'top', 'width', 'height', 'opacity', 'background-color']) }}>
      <img src={asset('395:680')} alt="" style={{ position: 'absolute', left: k.av[0], top: k.av[1], width: 107.7, height: 107.7, transition: T(['left', 'top']) }} />
      <div style={{ position: 'absolute', left: 151.9, top: 55.2, width: 110.4, height: 17.9, opacity: k.stars, transform: `scale(${k.stars ? 1 : 0.6})`, transition: T(['opacity', 'transform']) }}>
        {[0.4, 22.5, 44.6, 66.7, 88.7].map((x) => <Star key={x} x={x} />)}
      </div>
      <div style={{ position: 'absolute', left: k.txt[0], top: k.txt[1], width: k.txt[2], transition: T(['left', 'top', 'width']) }}>
        <p style={{ margin: 0, ...fontStyle('Poppins|Regular', k.fz), lineHeight: k.lh + 'px', color: GREEN, textAlign: k.align, transition: T(['font-size', 'line-height']) }}>{review.text}</p>
        <p style={{ margin: `${k.gap}px auto 0`, width: k.boldW, ...fontStyle('Poppins|Bold', k.fz), lineHeight: k.lh + 'px', color: GREEN, textAlign: 'center', transition: T(['font-size', 'line-height', 'width', 'margin']) }}>{review.bold}</p>
      </div>
      <div style={{ position: 'absolute', left: k.pill[0], top: k.pill[1], width: k.pill[2], height: k.pill[3], borderRadius: 689.6, background: '#d9d9d9',
        boxShadow: '0 6.9px 13.8px 0 rgba(0,38,26,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: T(['left', 'top', 'width', 'height']) }}>
        <span style={{ ...fontStyle('Comfortaa|Bold', k.pfz), color: GREEN, lineHeight: 'normal', whiteSpace: 'nowrap', transition: T(['font-size']) }}>{review.name}</span>
      </div>
    </article>
  )
}

// Three-card carousel: the centre review is index `active`; neighbours wrap around
export default function Reviews({ active, go }) {
  const n = REVIEWS.length
  const slotOf = (i) => {
    const d = (i - active + n) % n
    return d === 0 ? 'center' : d === 1 ? 'right' : 'left'
  }
  const pos = (active - 1 + n) % n // 0-based page shown as "x of 3"
  return (
    <>
      {REVIEWS.map((r, i) => (
        <Card key={r.name} review={r} slot={slotOf(i)} onClick={() => slotOf(i) !== 'center' && go(i)} />
      ))}
      {/* progress track + indicator (Figma 395:659 / 395:660) */}
      <div style={{ position: 'absolute', left: 528.7, top: 6037.4, width: 386.6, height: 2.8, borderRadius: 1.4, background: 'rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', left: 528.7 + pos * 128.75, top: 6038.1, width: 129.1, height: 2.8, borderRadius: 1.4, background: '#aed138', transition: T(['left']) }} />
    </>
  )
}
