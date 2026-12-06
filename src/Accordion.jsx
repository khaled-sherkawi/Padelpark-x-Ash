import { useState } from 'react'
import { fontStyle } from './Frame.jsx'

const GREEN = '#014d3c'

// Chevron from the Figma rows (16.5 x 8.4, 0.9px stroke)
export function Chevron({ color = GREEN, w = 16.5, h = 8.4, stroke = 1.2, className }) {
  return (
    <svg className={className} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" style={{ display: 'block', overflow: 'visible' }}>
      <path d={`M0.6 0.6 L${w / 2} ${h - 0.6} L${w - 0.6} 0.6`} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Figma FAQ / subscription rows: 705 x 55.5, radius 16.5, 0.9px inside stroke.
// One row opens at a time; the open row grows over the rows below it.
export default function Accordion({ x, items, w = 705, h = 55.5, fill = 'transparent' }) {
  const [open, setOpen] = useState(-1)
  return items.map((it, i) => {
    const on = open === i
    return (
      <div key={it.q} className="pp-acc" aria-expanded={on}
        style={{ position: 'absolute', left: x, top: it.y, width: w, minHeight: h, borderRadius: 16.5, zIndex: on ? 6 : 1,
          background: on ? '#ffffff' : fill, boxShadow: on ? `inset 0 0 0 0.9px ${GREEN}, 0 12px 30px rgba(1,77,60,0.18)` : `inset 0 0 0 0.9px ${GREEN}`,
          transition: 'box-shadow .3s ease, background-color .3s ease' }}>
        <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-controls={`acc-${i}`}
          style={{ position: 'relative', display: 'block', width: '100%', height: h, padding: 0, border: 0, background: 'none', cursor: 'pointer', textAlign: 'left' }}>
          <span style={{ position: 'absolute', left: 29.5, top: 11.3, ...fontStyle('Poppins|Medium', 21.6), color: '#014d2d', lineHeight: 'normal', whiteSpace: 'nowrap' }}>{it.q}</span>
          <span style={{ position: 'absolute', left: 661.6, top: 23.4 }}><Chevron className="pp-acc-chev" /></span>
        </button>
        <div id={`acc-${i}`} style={{ display: 'grid', gridTemplateRows: on ? '1fr' : '0fr', transition: 'grid-template-rows .3s ease' }}>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 29.5px 20px', ...fontStyle('Poppins|Regular', 16), lineHeight: '25px', color: GREEN }}>{it.a}</div>
          </div>
        </div>
      </div>
    )
  })
}
