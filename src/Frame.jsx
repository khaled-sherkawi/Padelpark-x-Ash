import { createContext, useContext } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './cart.jsx'

// Turns a Figma node id into the file name used in /public/assets
export const assetName = (id) => id.replace(/[:;]/g, '-')
export const asset = (id, ext = 'png') => `${import.meta.env.BASE_URL}assets/${assetName(id)}.${ext}`

const WEIGHTS = { Thin: 100, ExtraLight: 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, 'Semi Bold': 600, Bold: 700, ExtraBold: 800, 'Extra Bold': 800, Black: 900 }
const FAMILY = {
  Poppins: "'Poppins', sans-serif",
  'Bebas Neue': "'Bebas Neue', sans-serif",
  'Big Shoulders Display': "'Big Shoulders Display', sans-serif",
  Comfortaa: "'Comfortaa', sans-serif",
  Inter: "'Inter', sans-serif",
}

export function fontStyle(f, z) {
  const [fam, st] = f.split('|')
  return { fontFamily: FAMILY[fam] || fam, fontWeight: WEIGHTS[st] || 400, fontSize: z }
}

function gradientCss(p) {
  // Figma gradientTransform maps the gradient to the unit square; derive the CSS angle
  const [[a, b], [c, d]] = p.tf
  const det = a * d - b * c || 1
  // inverse transform applied to the gradient axis (0,0.5)->(1,0.5)
  const ix = d / det, iy = -c / det
  const angle = (Math.atan2(iy, ix) * 180) / Math.PI + 90
  const stops = p.s.map(([pos, col]) => `${col} ${pos}%`).join(', ')
  if (p.g === 'RAD') return `radial-gradient(${stops})`
  return `linear-gradient(${angle}deg, ${stops})`
}

export function background(fills) {
  if (!fills || !Array.isArray(fills) || !fills.length) return {}
  const layers = [...fills].reverse().map((p) => (typeof p === 'string' ? `linear-gradient(${p}, ${p})` : p.s ? gradientCss(p) : null)).filter(Boolean)
  if (layers.length === 1 && typeof fills[0] === 'string') return { backgroundColor: fills[0] }
  return { backgroundImage: layers.join(', ') }
}

function shadows(fx, text) {
  if (!fx) return {}
  const out = {}
  const sh = fx.filter((e) => e[0] === 'DS' || e[0] === 'IS')
  if (sh.length) {
    if (text) out.textShadow = sh.map(([, r, x, y, , c]) => `${x}px ${y}px ${r / 2}px ${c}`).join(', ')
    else out.boxShadow = sh.map(([t, r, x, y, s, c]) => `${t === 'IS' ? 'inset ' : ''}${x}px ${y}px ${r}px ${s}px ${c}`).join(', ')
  }
  const glass = fx.find((e) => e[0] === 'G' || e[0] === 'BB')
  if (glass) out.backdropFilter = out.WebkitBackdropFilter = `blur(${glass[1] / 2}px)`
  return out
}

function radius(r) {
  if (r == null) return {}
  if (Array.isArray(r)) return { borderRadius: r.map((v) => v + 'px').join(' ') }
  return { borderRadius: r }
}

function stroke(n) {
  if (!n.k || !n.k.length || typeof n.k[0] !== 'string') return {}
  const w = Array.isArray(n.kw) ? n.kw : [n.kw, n.kw, n.kw, n.kw]
  const style = n.kd ? 'dashed' : 'solid'
  if (n.ka === 'I' && n.kd) return { borderColor: n.k[0], borderStyle: style, borderWidth: w.map((v) => v + 'px').join(' '), boxSizing: 'border-box' }
  if (n.ka === 'I') return { _inset: `inset 0 0 0 ${w[0]}px ${n.k[0]}` }
  const off = n.ka === 'C' ? -w[0] / 2 : 0
  return { outline: `${w[0]}px ${style} ${n.k[0]}`, outlineOffset: off }
}

// Interactive wrapper: router links, external links, cart actions and toggles
// Pages can handle their own '#action' links (join a plan, redeem a reward...)
export const ActionCtx = createContext(null)

function Interactive({ lk, style, className, children, nid }) {
  const onAction = useContext(ActionCtx)
  const { add, toast } = useCart()
  const cls = 'pp-hit ' + (className || '')
  if (!lk) return <div style={style} className={className} data-node-id={nid}>{children}</div>
  if (lk.startsWith('/')) return <Link to={lk} style={style} className={cls} data-node-id={nid}>{children}</Link>
  if (/^(https?:|mailto:|tel:)/.test(lk)) return <a href={lk} target={lk.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={style} className={cls} data-node-id={nid}>{children}</a>
  const onClick = (e) => {
    if (lk.startsWith('#add')) {
      const [, name = 'Item', price = ''] = lk.split(':')
      add(name, price)
    } else if (lk === '#fav') {
      e.currentTarget.classList.toggle('pp-fav-on')
      toast(e.currentTarget.classList.contains('pp-fav-on') ? 'Added to favourites' : 'Removed from favourites')
    } else if (lk === '#tab') {
      const parent = e.currentTarget.parentElement
      parent.querySelectorAll('.pp-tab').forEach((t) => t.classList.toggle('pp-tab-on', t === e.currentTarget))
    } else {
      if (onAction) onAction(lk, e)
    }
  }
  return <div role="button" data-node-id={nid} tabIndex={0} onClick={onClick} onKeyDown={(e) => e.key === 'Enter' && onClick(e)} style={style} className={cls + (lk === '#tab' ? ' pp-tab' : '')}>{children}</div>
}

export function Text({ n, ox, oy }) {
  const [x, y, w, h] = n.b
  const fixed = !!n.w
  const style = {
    position: 'absolute', left: x - ox + (n.ox || 0), top: y - oy + (n.oy || 0), margin: 0,
    width: fixed ? w : undefined, minHeight: fixed ? h : undefined,
    whiteSpace: fixed ? 'pre-wrap' : 'pre', textAlign: n.ah === 'C' ? 'center' : n.ah === 'R' ? 'right' : n.ah === 'J' ? 'justify' : 'left',
    lineHeight: 'normal', opacity: n.op, pointerEvents: n.np ? 'none' : undefined,
    ...shadows(n.fx, true),
  }
  // rotated (Figma rotation is counter-clockwise) or mirrored text, rotating around the layer's top-left like Figma
  if (n.rt || n.fl || n.sc) { style.transformOrigin = '0 0'; style.transform = `${n.fl ? 'scaleX(-1) ' : ''}${n.rt ? `rotate(${-n.rt}deg) ` : ''}${n.sc ? `scale(${n.sc[0]}, ${n.sc[1]})` : ''}` }
  if (n.st) { style.WebkitTextStroke = `${n.st[1]}px ${n.st[0]}`; style.paintOrder = 'stroke fill' }
  if (!fixed && n.ah === 'C') { style.width = w; style.whiteSpace = 'pre' }
  if (!fixed && n.ah === 'R') { style.width = w }
  const content = n.sg.map((s, i) => (
    <span key={i} style={{
      ...fontStyle(s.f, s.z), color: n.gh ? 'transparent' : s.c && s.c[0], letterSpacing: s.ls ? s.ls + 'px' : undefined,
      lineHeight: s.lh ? s.lh + 'px' : undefined, textDecoration: s.td === 'U' ? 'underline' : s.td === 'S' ? 'line-through' : undefined,
      textTransform: s.tc === 'UPPER' ? 'uppercase' : s.tc === 'LOWER' ? 'lowercase' : s.tc === 'TITLE' ? 'capitalize' : undefined,
    }}>{s.s}</span>
  ))
  if (n.lk) return <Interactive lk={n.lk} style={style} nid={n.i}>{content}</Interactive>
  return <p style={style} data-node-id={n.i}>{content}</p>
}

export function Img({ n, ox, oy, ext }) {
  const r = n.rb || n.b
  if (!r) return null
  const [x, y, w, h] = r
  const style = { position: 'absolute', left: x - ox, top: y - oy, width: w, height: h, opacity: n.gh ? 0 : ext === 'png' ? undefined : n.op, pointerEvents: n.lk ? 'auto' : 'none', display: 'block' }
  const img = <img src={asset(n.i, ext)} alt={n.tx || ''} draggable={false} style={n.lk ? { width: '100%', height: '100%', display: 'block' } : { ...style, objectFit: n.cover ? 'cover' : undefined, transition: 'height .35s ease' }} className="pp-img" data-node-id={n.i} />
  if (n.lk) return <Interactive lk={n.lk} style={style} nid={n.i}>{img}</Interactive>
  return img
}

export function Node({ n, ox = 0, oy = 0, custom }) {
  if (custom && custom[n.i]) return custom[n.i](n, ox, oy)
  if (custom && custom[n.m]) return custom[n.m](n, ox, oy)
  if (n.m === 't') return <Text n={n} ox={ox} oy={oy} />
  if (n.m === 'p') return <Img n={n} ox={ox} oy={oy} ext="png" />
  if (n.m === 's') return n.rb ? <Img n={n} ox={ox} oy={oy} ext="svg" /> : null
  const [x, y, w, h] = n.b
  const style = {
    position: 'absolute', left: x - ox, top: y - oy, width: w, height: h, opacity: n.op, transition: n.cover ? 'height .35s ease' : undefined,
    overflow: n.cl ? 'hidden' : undefined,
    ...background(n.f), ...radius(n.r), ...stroke(n), ...shadows(n.fx),
  }
  if (n.gh) { delete style.backgroundColor; delete style.backgroundImage; delete style.boxShadow; delete style.outline; delete style.border; delete style.borderColor; style._inset = undefined }
  if (style._inset) { style.boxShadow = [style._inset, style.boxShadow].filter(Boolean).join(', '); delete style._inset }
  if (n.m === 'e') style.borderRadius = '50%'
  // plain shapes never catch clicks, so decorative layers can't block the buttons under them
  style.pointerEvents = n.lk ? 'auto' : 'none'
  const kids = n.c ? n.c.map((c) => <Node key={c.i} n={c} ox={x} oy={y} custom={custom} />) : null
  if (n.lk) return <Interactive lk={n.lk} style={style} nid={n.i}>{kids}</Interactive>
  return <div style={style} data-node-id={n.i}>{kids}</div>
}

// A full Figma frame drawn at its design size (1440 wide); the page scales it to the viewport
// shifts: [{ y, h, ids }] opens space at frame height y (accordions, booking steps, profile header);
//   every top-level layer starting at or below y (or listed in ids) moves down by h, smoothly.
// hidden: ids of top-level layers to fade out (e.g. checkout before the booking details are filled in).
// stretch: { id: px } makes a background layer taller so a section grows with its content (images use cover).
export function Frame({ data, custom, children, onAction, shifts = [], hidden = [], stretch = {} }) {
  const total = shifts.reduce((a, s) => a + s.h, 0)
  // the page always ends exactly at the bottom of the shared footer
  const foot = data.c.find((c) => c.m === 'footer')
  const height = (foot ? foot.b[1] + foot.b[3] : data.h) + total
  const offset = (n) => shifts.reduce((a, s) => ((n.b && n.b[1] >= s.y) || (s.ids && s.ids.includes(n.i)) ? a + s.h : a), 0)
  const grow = (n) => {
    const px = stretch[n.i]; if (!px) return n
    const tall = (r) => r && [r[0], r[1], r[2], r[3] + px]
    return { ...n, b: tall(n.b), rb: tall(n.rb), cover: 1 }
  }
  return (
    <ActionCtx.Provider value={onAction || null}>
    <div className="pp-frame" style={{ width: data.w, height, transition: 'height .35s ease', ...background(data.f) }} data-node-id={data.id}>
      {data.c.map((c) => {
        const off = hidden.includes(c.i)
        return (
          <div key={c.i} className="pp-shift" aria-hidden={off || undefined} style={{ position: 'absolute', left: 0, top: offset(c), width: 0, height: 0, transition: 'top .35s ease, opacity .35s ease', opacity: off ? 0 : 1, pointerEvents: off ? 'none' : undefined, visibility: off ? 'hidden' : 'visible' }}>
            <Node n={grow(c)} custom={custom} />
          </div>
        )
      })}
      {children}
    </div>
    </ActionCtx.Provider>
  )
}
