import { asset } from '../lib/paths.js'
import { CREAM, GREEN, txt } from '../lib/theme.js'

// Polaroid style social card (Figma 333:548 / 333:558 / 333:567): cream card, rounded photo, real label.
// Each card gets its own photo, tilt and link.
export default function SocialCard({ cx, cy, img, label, rotate = 0, href, onClick }) {
  const W = 387; const H = 447
  const inner = (
    <>
      <img src={img.startsWith('/') ? img : asset(img)} alt="" draggable={false}
        style={{ position: 'absolute', left: 16, top: 20, width: 354, height: 329, borderRadius: 50, objectFit: 'cover', display: 'block' }} />
      <span style={{ position: 'absolute', left: 17, right: 17, top: 372, textAlign: 'center', ...txt('Poppins|SemiBold', 25, GREEN) }}>{label}</span>
    </>
  )
  const style = { position: 'absolute', left: cx - W / 2, top: cy - H / 2, width: W, height: H, borderRadius: 50, background: CREAM, boxShadow: '0 10px 24px rgba(0,0,0,.18)', transform: `rotate(${rotate}deg)`, display: 'block', textDecoration: 'none', cursor: 'pointer', border: 0, padding: 0 }
  return href
    ? <a href={href} target="_blank" rel="noreferrer" className="pp-social-card pp-hit" aria-label={label} style={style}>{inner}</a>
    : <button type="button" onClick={onClick} className="pp-social-card pp-hit" aria-label={label} style={style}>{inner}</button>
}
