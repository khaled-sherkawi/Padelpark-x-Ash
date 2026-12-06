// Shared design tokens and UI components, so every page uses the same buttons, dropdowns and cards.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { fontStyle } from './Frame.jsx'

export const GREEN = '#014d3c'
export const LIME = '#aed138'
export const LEAF = '#83be42'
export const CREAM = '#f3efe6'
export const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
export const txt = (f, z, color = GREEN) => ({ ...fontStyle(f, z), color, lineHeight: 'normal', margin: 0 })

// Pill button in the designers' two styles:
//   lime  = lime fill, dark green text ("Explore Membership", "View Menu")
//   green = dark green fill, lime text ("Join Now", "Cancel Subscription")
// size lg = 52px high / 16px text, sm = 40px / 14px. Renders a <Link> when `to` is given.
export function Button({ variant = 'lime', size = 'lg', to, href, children, style, className = '', ...rest }) {
  const lime = variant === 'lime'
  const s = {
    height: size === 'lg' ? 52 : 40, padding: size === 'lg' ? '0 26px' : '0 18px', borderRadius: 100, border: 0, cursor: 'pointer',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap', textDecoration: 'none', boxSizing: 'border-box',
    background: lime ? LIME : GREEN, ...txt('Poppins|Bold', size === 'lg' ? 16 : 14, lime ? GREEN : LIME), ...style,
  }
  const cls = `pp-hit pp-button ${className}`
  if (to) return <Link to={to} className={cls} style={s} {...rest}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls} style={s} {...rest}>{children}</a>
  return <button type="button" className={cls} style={s} {...rest}>{children}</button>
}

// Chevron used by dropdowns and accordions
export function Chevron({ color = GREEN, w = 16.5, h = 8.4, stroke = 1.2, className, style }) {
  return (
    <svg className={className} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" style={{ display: 'block', overflow: 'visible', ...style }}>
      <path d={`M0.6 0.6 L${w / 2} ${h - 0.6} L${w - 0.6} 0.6`} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Themed dropdown that replaces the browser's grey list everywhere on the site.
// options: [[value, label]]. `trigger` lets a page draw its own closed state (e.g. the homepage hero fields);
// otherwise it shows the dark green field from the Figma "Time pop up".
export function Dropdown({ value, options, onChange, label, trigger, style, listWidth, align = 'left', fontSize = 20 }) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(-1)
  const box = useRef(); const list = useRef()
  const idx = options.findIndex(([v]) => String(v) === String(value))
  useEffect(() => {
    if (!open) return undefined
    setHi(idx)
    const off = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  // scroll inside the list only (scrollIntoView would also scroll the page)
  const reveal = (i, center) => {
    const ul = list.current; const li = ul?.children[i]; if (!li) return
    if (center) ul.scrollTop = li.offsetTop - ul.clientHeight / 2 + li.offsetHeight / 2
    else if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight
  }
  useEffect(() => { if (open && idx >= 0) reveal(idx, true) }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (v) => { onChange(v); setOpen(false) }
  const onKey = (e) => {
    if (e.key === 'Escape') return setOpen(false)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!open) return setOpen(true)
      const n = Math.max(0, Math.min(options.length - 1, hi + (e.key === 'ArrowDown' ? 1 : -1))); setHi(n)
      reveal(n); return undefined
    }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (open && hi >= 0) pick(options[hi][0]); else setOpen(true) }
    return undefined
  }
  const current = idx >= 0 ? options[idx][1] : ''
  return (
    <div ref={box} style={{ position: 'absolute', zIndex: open ? 50 : 2, ...style }}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)} onKeyDown={onKey}
        className="pp-dd-trigger" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', padding: 0, border: 0, background: 'none', cursor: 'pointer', textAlign: 'left' }}>
        {trigger ? trigger({ open, current }) : (
          <span style={{ position: 'absolute', inset: 0, borderRadius: 10, background: GREEN, display: 'flex', alignItems: 'center', padding: '0 46px 0 16px', boxShadow: open ? `0 0 0 2px ${LIME}` : 'none', transition: 'box-shadow .2s ease' }}>
            <span style={{ ...txt('Poppins|Regular', fontSize, LIME), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{current}</span>
            <Chevron color={LIME} w={20.4} h={10.4} stroke={1.5} style={{ position: 'absolute', right: 16, top: '50%', marginTop: -5.2, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .25s ease' }} />
          </span>
        )}
      </button>
      {open && (
        <ul ref={list} role="listbox" aria-label={label} className="pp-dd-list"
          style={{ position: 'absolute', top: 'calc(100% + 8px)', [align]: 0, width: listWidth || '100%', maxHeight: 264, overflowY: 'auto', margin: 0, padding: 6, listStyle: 'none', boxSizing: 'border-box',
            background: '#ffffff', borderRadius: 14, boxShadow: '0 16px 40px rgba(1,77,60,0.25), inset 0 0 0 1.5px ' + GREEN, animation: 'pp-dd .18s ease-out' }}>
          {options.map(([v, t], i) => {
            const sel = i === idx
            return (
              <li key={v} role="option" aria-selected={sel} onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(v) }}
                style={{ padding: '9px 14px', borderRadius: 9, cursor: 'pointer', ...txt(sel ? 'Poppins|SemiBold' : 'Poppins|Medium', 16, sel ? LIME : GREEN), whiteSpace: 'nowrap',
                  background: sel ? GREEN : i === hi ? 'rgba(174,209,56,0.3)' : 'transparent' }}>
                {t}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

// Round member photo, or their initials on lime when there is no photo
export function Avatar({ size, photo, name, ring = 0, fontSize }) {
  const parts = (name || '?').trim().split(/\s+/)
  const initials = (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() // first + last name
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: LIME, boxShadow: ring ? `0 0 0 ${ring}px #ffffff` : 'none' }}>
      {photo
        ? <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : <span style={{ ...fontStyle('Bebas Neue|Regular', fontSize || size * 0.5), color: GREEN, lineHeight: 1, marginTop: size * 0.04 }}>{initials}</span>}
    </span>
  )
}

// Smoothly scrolls the window to an element with this id (block: 'start' | 'center'), after an optional delay
export function scrollToId(id, { block = 'start', delay = 0 } = {}) {
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block }), delay)
}

// Small underlined text button, e.g. "Forgot password?"
export function TextLink({ children, onClick, color = GREEN, size = 15, style }) {
  return (
    <button type="button" onClick={onClick} className="pp-textlink"
      style={{ padding: 0, border: 0, background: 'none', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3, ...txt('Poppins|SemiBold', size, color), ...style }}>{children}</button>
  )
}

// Round lime icon button (receipt download, cart, close)
export function IconButton({ label, onClick, size = 46, bg = LIME, children, style }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="pp-hit pp-icon-btn"
      style={{ width: size, height: size, borderRadius: '50%', border: 0, background: bg, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', padding: 0, ...style }}>{children}</button>
  )
}

// Cup icon used for the drinks checkout
export function CupIcon({ color = LIME, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <path d="M5 7h14l-1.6 13a1.5 1.5 0 0 1-1.5 1.3H8.1a1.5 1.5 0 0 1-1.5-1.3L5 7z" /><path d="M4 7h16" /><path d="M14 7l1.5-5" /><path d="M6 12h12" />
    </svg>
  )
}

// Download icon used for receipts
export function DownloadIcon({ color = GREEN, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 20h16" />
    </svg>
  )
}

// Lime "points" style card from the Figma reward / best-seller cards: white card, radius 50,
// lime bottom band, drop shadow 0 4 4 @25%, product photo standing out of the top.
export function RewardCard({ x, y, w, h, band, img, imgBox, title, sub, titleSize, onClick, dim, badge }) {
  return (
    <button type="button" onClick={onClick} className="pp-reward" aria-label={`${title}, ${sub}`}
      style={{ ...abs(x, y, w, h), padding: 0, border: 0, background: 'none', cursor: 'pointer', textAlign: 'left' }}>
      <span className="pp-reward-card" style={{ ...abs(0, band.top, w, h - band.top), borderRadius: 50, background: '#ffffff', boxShadow: '0 4px 4px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
        <span style={{ ...abs(0, h - band.top - band.h, w, band.h), background: LIME }} />
      </span>
      <img src={img} alt="" draggable={false} className="pp-reward-img" style={{ ...abs(imgBox[0], imgBox[1], imgBox[2], imgBox[3]), objectFit: 'contain', filter: dim ? 'grayscale(.5) opacity(.75)' : 'none' }} />
      <span style={{ position: 'absolute', left: band.pad, top: band.titleY, ...txt('Poppins|SemiBold', titleSize, '#000000'), whiteSpace: 'nowrap' }}>{title}</span>
      <span style={{ position: 'absolute', left: band.pad, top: band.subY, ...txt('Poppins|Regular', titleSize, '#000000'), whiteSpace: 'nowrap' }}>{sub}</span>
      {badge && <span style={{ position: 'absolute', right: band.pad, top: band.subY + 2, padding: '2px 10px', borderRadius: 100, background: GREEN, ...txt('Poppins|Bold', 12, LIME) }}>{badge}</span>}
    </button>
  )
}
