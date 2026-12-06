import { useLayoutEffect, useRef, useState } from 'react'
import { fontStyle } from './Frame.jsx'

const GREEN = '#014d3c'

// Chevron from the Figma rows (16.5 x 8.4)
export function Chevron({ color = GREEN, w = 16.5, h = 8.4, stroke = 1.2, className }) {
  return (
    <svg className={className} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" style={{ display: 'block', overflow: 'visible' }}>
      <path d={`M0.6 0.6 L${w / 2} ${h - 0.6} L${w - 0.6} 0.6`} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Figma FAQ / subscription rows: 705 x 55.5, radius 16.5, 0.9px inside stroke.
// One row opens at a time. The open row grows and pushes the rows under it down;
// onGrow(px) lets the page push the following sections down by the same amount.
export default function Accordion({ x, items, w = 705, h = 55.5, fill = 'transparent', onGrow, initial = -1 }) {
  const [open, setOpen] = useState(initial)
  const [extra, setExtra] = useState(0)
  const refs = useRef([])
  useLayoutEffect(() => {
    const px = open < 0 ? 0 : (refs.current[open]?.scrollHeight || 0)
    setExtra(px)
    if (onGrow) onGrow(px)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, items])
  return items.map((it, i) => {
    const on = open === i
    const top = it.y + (open >= 0 && i > open ? extra : 0)
    return (
      <div key={it.q} className="pp-acc" aria-expanded={on}
        style={{ position: 'absolute', left: x, top, width: w, height: h + (on ? extra : 0), borderRadius: 16.5, overflow: 'hidden',
          background: on ? '#ffffff' : fill, boxShadow: `inset 0 0 0 0.9px ${GREEN}`,
          transition: 'top .35s ease, height .35s ease, background-color .3s ease' }}>
        <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-controls={`acc-${it.q}`}
          style={{ position: 'relative', display: 'block', width: '100%', height: h, padding: 0, border: 0, background: 'none', cursor: 'pointer', textAlign: 'left' }}>
          <span style={{ position: 'absolute', left: 29.5, top: 11.3, ...fontStyle('Poppins|Medium', 21.6), color: '#014d2d', lineHeight: 'normal', whiteSpace: 'nowrap' }}>{it.q}</span>
          <span style={{ position: 'absolute', left: 661.6, top: 23.4 }}><Chevron className="pp-acc-chev" /></span>
        </button>
        <div id={`acc-${it.q}`} ref={(el) => { refs.current[i] = el }}
          style={{ padding: '0 29.5px 20px', ...fontStyle('Poppins|Regular', 16), lineHeight: '25px', color: GREEN, opacity: on ? 1 : 0, transition: 'opacity .3s ease' }}>
          {it.a}
        </div>
      </div>
    )
  })
}
