import { shortName } from '../lib/reviews.js'
import { HOME_LAYOUT } from '../lib/reviewLayouts.js'
import { Link } from 'react-router-dom'
import { asset, photoUrl } from '../lib/paths.js'
import { fontStyle, GREEN, LIME } from '../lib/theme.js'
import { Avatar as UserAvatar } from './ui.jsx'


const EASE = 'cubic-bezier(.65,0,.35,1)'
const T = (props) => props.map((p) => `${p} .7s ${EASE}`).join(', ')


// inner positions measured on the homepage cards (scale 1)
const INNER = {
  side: { av: [95.2, -65.6], txt: [49, 22.4, 199.5], fz: 10.4, lh: 15.5, align: 'left', boldW: 134.6, gap: 5.6, pill: [105.6, 112.8, 86.3, 28.3], pfz: 12.4, stars: 0 },
  center: { av: [153.3, -48.4], txt: [34.5, 85.6, 345.1], fz: 13.1, lh: 19.7, align: 'center', boldW: 302, gap: 1.8, pill: [141.5, 189.1, 131.2, 39.3], pfz: 15.2, stars: 1 },
}

function Avatar({ review, s, left, top }) {
  const box = { position: 'absolute', left, top, width: 107.7 * s, height: 107.7 * s, transition: T(['left', 'top']) }
  return (
    <div style={box}>
      <div style={{ position: 'absolute', left: 18.8 * s, top: 13.3 * s, borderRadius: '50%', boxShadow: `0 ${4 * s}px ${10 * s}px rgba(0,0,0,0.25)` }}>
        <UserAvatar size={70.1 * s} ring={5 * s} photo={review.mine ? review.photo : photoUrl('395-667')} name={review.name} fontSize={34 * s} />
      </div>
    </div>
  )
}

function Card({ review, slot, s, slots, onClick }) {
  const hidden = slot === 'hidden'
  const g = hidden ? slots.center : slots[slot]
  const k = INNER[slot === 'center' || hidden ? 'center' : 'side']
  const side = slot === 'left' || slot === 'right'
  const stars = review.stars || 5
  return (
    <article onClick={onClick} className={side ? 'pp-hit' : ''} aria-hidden={slot !== 'center'}
      style={{ position: 'absolute', left: g.x, top: g.y, width: g.w, height: g.h, zIndex: slot === 'center' ? 3 : 1,
        opacity: hidden ? 0 : side ? 0.5 : 1, transform: hidden ? 'scale(.85)' : 'none', pointerEvents: hidden ? 'none' : 'auto',
        borderRadius: 20.7 * s, background: side ? 'rgba(255,255,255,0.72)' : '#ffffff', boxShadow: `0 ${20.7 * s}px ${41.4 * s}px 0 rgba(0,38,26,0.28)`,
        cursor: side ? 'pointer' : 'default', transition: T(['left', 'top', 'width', 'height', 'opacity', 'background-color', 'transform']) }}>
      <Avatar review={review} s={s} left={k.av[0] * s} top={k.av[1] * s} />
      <div style={{ position: 'absolute', left: 151.9 * s, top: 55.2 * s, width: 110.4 * s, height: 17.9 * s, opacity: k.stars, transform: `scale(${k.stars ? 1 : 0.6})`, transition: T(['opacity', 'transform']) }}>
        {[0.4, 22.5, 44.6, 66.7, 88.7].map((x, i) => (
          <img key={x} src={asset('395:671', 'svg')} alt="" style={{ position: 'absolute', left: x * s, top: 0, width: 17.1 * s, height: 16.2 * s, opacity: i < stars ? 1 : 0.25 }} />
        ))}
      </div>
      <div style={{ position: 'absolute', left: k.txt[0] * s, top: k.txt[1] * s, width: k.txt[2] * s, transition: T(['left', 'top', 'width']) }}>
        <p style={{ margin: 0, ...fontStyle('Poppins|Regular', k.fz * s), lineHeight: k.lh * s + 'px', color: GREEN, textAlign: k.align, transition: T(['font-size', 'line-height']) }}>{review.text}</p>
        {review.bold && <p style={{ margin: `${k.gap * s}px auto 0`, width: k.boldW * s, ...fontStyle('Poppins|Bold', k.fz * s), lineHeight: k.lh * s + 'px', color: GREEN, textAlign: 'center', transition: T(['font-size', 'line-height', 'width', 'margin']) }}>{review.bold}</p>}
      </div>
      <div style={{ position: 'absolute', left: k.pill[0] * s, top: k.pill[1] * s, width: k.pill[2] * s, height: k.pill[3] * s, borderRadius: 689.6, background: '#d9d9d9',
        boxShadow: `0 ${6.9 * s}px ${13.8 * s}px 0 rgba(0,38,26,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: T(['left', 'top', 'width', 'height']) }}>
        <span style={{ ...fontStyle('Comfortaa|Bold', k.pfz * s), color: GREEN, lineHeight: 'normal', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '88%', transition: T(['font-size']) }}>{review.mine ? shortName(review.name) : review.name}</span>
      </div>
    </article>
  )
}

function EmptyCard({ layout }) {
  const { s, slots } = layout
  const g = slots.center
  return (
    <article style={{ position: 'absolute', left: g.x, top: g.y, width: g.w, height: g.h, zIndex: 3, borderRadius: 20.7 * s, background: '#ffffff',
      boxShadow: `0 ${20.7 * s}px ${41.4 * s}px 0 rgba(0,38,26,0.28)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 * s, animation: 'pp-fade .5s ease' }}>
      <p style={{ margin: 0, ...fontStyle('Poppins|Bold', 15 * s), color: GREEN, textAlign: 'center', padding: `0 ${30 * s}px` }}>No Ash Lounge reviews yet.<br />Be the first to share yours!</p>
      <Link to="/community#review-us" className="pp-hit pp-btn" style={{ background: LIME, color: GREEN, borderRadius: 100, padding: `${10 * s}px ${22 * s}px`, ...fontStyle('Poppins|Bold', 13 * s), textDecoration: 'none' }}>Write a review</Link>
    </article>
  )
}


export default function Reviews({ list, active, go, layout = HOME_LAYOUT }) {
  const n = list.length
  const { s, slots, track } = layout
  if (!n) return <EmptyCard layout={layout} />
  const slotOf = (i) => {
    const d = (i - active + n) % n
    if (d === 0) return 'center'
    if (d === 1) return 'right'
    if (d === n - 1 && n > 2) return 'left'
    return 'hidden'
  }
  const seg = track.w / n
  return (
    <>
      {list.map((r, i) => (
        <Card key={r.id || r.name} review={r} slot={slotOf(i)} s={s} slots={slots} onClick={() => { const sl = slotOf(i); if (sl === 'left' || sl === 'right') go(i) }} />
      ))}
      <div style={{ position: 'absolute', left: track.x, top: track.y, width: track.w, height: track.h, borderRadius: track.h / 2, background: 'rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', left: track.x + active * seg, top: track.y + track.dy, width: seg, height: track.h, borderRadius: track.h / 2, background: LIME, transition: T(['left', 'width']) }} />
    </>
  )
}

// "On the court" / "At Ash Lounge" switch (Figma Frame 37). Geometry is given at scale 1 (homepage).
export function ReviewTabs({ x, y, s = 1, tab, setTab }) {
  const pill = (key, label, left, w, textLeft) => {
    const on = tab === key
    return (
      <button type="button" onClick={() => setTab(key)} className="pp-hit"
        style={{ position: 'absolute', left: left * s, top: 1.6 * s, width: w * s, height: 35.8 * s, borderRadius: 805.6, border: 0, padding: 0, cursor: 'pointer',
          background: on ? GREEN : '#ffffff', transition: 'background-color .3s ease' }}>
        <span style={{ position: 'absolute', left: textLeft * s, top: 7.2 * s, ...fontStyle('Poppins|SemiBold', 14 * s), color: on ? '#ffffff' : GREEN, lineHeight: 'normal', whiteSpace: 'nowrap', transition: 'color .3s ease' }}>{label}</span>
      </button>
    )
  }
  return (
    <div role="tablist" style={{ position: 'absolute', left: x, top: y, width: 257 * s, height: 39.7 * s, borderRadius: 805.6, background: '#ffffff', boxShadow: `0 ${4.8 * s}px ${12.9 * s}px rgba(0,0,0,0.08)`, zIndex: 4 }}>
      {pill('court', 'On the court', 3.2, 121.6, 16.4)}
      {pill('ash', 'At Ash Lounge', 128.9, 121.6, 9.2)}
    </div>
  )
}
