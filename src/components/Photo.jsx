// A photo placed like the design, with its frame drawn in code: rounded corners, border, shadow,
// blur and tilt. The image file is only the plain picture.
// ph: { src, w, h, c: [centreX, centreY], rot, r, k: { c, w }, fx, drop }
//   rot  Figma rotation in degrees (counter-clockwise)
//   r    corner radius, or [topLeft, topRight, bottomRight, bottomLeft]
//   fx   effects: ['DS', x, y, blur, spread, colour] shadow, ['LB', radius] blur
//   drop true for cut-out pictures (shadow follows the picture's outline, not its box)
import { photoUrl } from '../lib/paths.js'

export default function Photo({ ph, alt = '', ox = 0, oy = 0, style, className }) {
  const { w, h, c, rot = 0, r, k, fx = [], drop } = ph
  const shadows = fx.filter((e) => e[0] === 'DS')
  const blur = fx.find((e) => e[0] === 'LB')
  const radius = Array.isArray(r) ? r.map((v) => `${v}px`).join(' ') : r || 0
  const filters = [
    blur && `blur(${blur[1] / 2}px)`,
    ...(drop ? shadows.map(([, x, y, b, , col]) => `drop-shadow(${x}px ${y}px ${b / 2}px ${col})`) : []),
  ].filter(Boolean)
  return (
    <div className={className} style={{
      position: 'absolute', left: c[0] - w / 2 - ox, top: c[1] - h / 2 - oy, width: w, height: h,
      transform: rot ? `rotate(${-rot}deg)` : undefined, borderRadius: radius,
      boxShadow: drop ? undefined : shadows.map(([, x, y, b, s, col]) => `${x}px ${y}px ${b}px ${s}px ${col}`).join(', ') || undefined,
      filter: filters.join(' ') || undefined, pointerEvents: 'none', ...style,
    }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden' }}>
        <img src={photoUrl(ph.src)} alt={alt} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      {k && <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: radius, boxShadow: `inset 0 0 0 ${k.w}px ${k.c}` }} />}
    </div>
  )
}
