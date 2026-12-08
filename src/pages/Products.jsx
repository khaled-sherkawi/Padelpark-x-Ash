import { useState } from 'react'
import data from '../data/products.json'
import { Frame } from '../components/Frame.jsx'
import { asset } from '../lib/paths.js'
import { fontStyle, GREEN, LIME } from '../lib/theme.js'
import { Nav, Footer } from '../components/Chrome.jsx'
import { useCart } from '../components/cart.jsx'
import CartButton from '../components/CartButton.jsx'
import { scrollToId } from '../lib/dom.js'

const SECTION_Y = { All: 823, Iced: 1640, 'Filtered Coffee': 2290, Hot: 2290, Shakes: 2810, Frappe: 4300, Refreshers: 3434, Shisha: 5104 }
const HEARTS = ['311:911', '311:914', '311:915', '311:916', '311:917']
const SHAKE_ROWS = ['SH1', 'SH2', 'SH3', 'SH4', 'SH5']

function Chips({ n }) {
  const [active, setActive] = useState('All')
  const go = (label) => {
    setActive(label)
    scrollToId('sec-' + label.replace(/\s/g, '-'))
  }
  return n.items.map(([label, x, w, tx]) => {
    const on = label === active
    return (
      <button key={label} type="button" onClick={() => go(label)} className="pp-hit pp-chip"
        style={{ position: 'absolute', left: x, top: 860, width: w, height: 39.7, borderRadius: 34, padding: 0, border: 0, cursor: 'pointer',
          background: on ? LIME : GREEN, boxShadow: on ? 'none' : `inset 0 0 0 1px ${LIME}` }}>
        <span style={{ position: 'absolute', left: tx, top: 5, ...fontStyle('Poppins|SemiBold', 20), color: on ? '#000000' : '#d9d9d9', lineHeight: 'normal', whiteSpace: 'pre' }}>{label}</span>
      </button>
    )
  })
}

function ShakeRow({ n, idx }) {
  const ink = (c) => (n.gh ? 'transparent' : c)
  const { add } = useCart()
  const [x, y] = n.b
  const [fav, setFav] = useState(false)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 610.4, height: 82.3, borderRadius: 14, overflow: 'hidden',
      boxShadow: n.gh ? 'none' : 'inset 0 0 0 1px #0a2a2233, 0px 4px 4px 0px #00000040' }} className="pp-row">
      <span style={{ position: 'absolute', left: 23.8, top: 25.7, ...fontStyle('Poppins|SemiBold', 22.4), color: ink(GREEN), lineHeight: 'normal', whiteSpace: 'pre' }}>{n.name}</span>
      <button type="button" aria-label={`Favourite ${n.name}`} onClick={() => setFav(!fav)} className={'pp-hit pp-heart' + (fav ? ' pp-fav-on' : '')}
        style={{ position: 'absolute', left: 182, top: 33, width: 22, height: 19, padding: 0, border: 0, background: 'none', cursor: 'pointer' }}>
        <img src={asset(HEARTS[idx], 'svg')} alt="" style={{ width: 22, height: 19, display: 'block' }} />
      </button>
      <span style={{ position: 'absolute', left: 268, top: 24.2, ...fontStyle('Poppins|SemiBold', 25.2), color: ink('#0a2a2299'), lineHeight: 'normal', whiteSpace: 'pre' }}>400,000 LBP</span>
      <button type="button" onClick={() => add(n.name + ' Shake', 400000)} className="pp-hit pp-btn"
        style={{ position: 'absolute', left: 462, top: 17.4, width: 137.2, height: 47.6, borderRadius: 100, background: GREEN, border: 0, padding: 0, cursor: 'pointer' }}>
        <span style={{ position: 'absolute', left: 47.6, top: 13.3, ...fontStyle('Poppins|SemiBold', 14), color: '#ffffff', lineHeight: 'normal', whiteSpace: 'pre' }}>+ Add</span>
      </button>
    </div>
  )
}

export default function Products() {
  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} />,
    chips: (n) => [<Chips key="chips" n={n} />, <CartButton key="order" x={1234} y={860} />],
    row: (n) => <ShakeRow key={n.i} n={n} idx={SHAKE_ROWS.indexOf(n.i)} />,
  }
  return (
    <Frame data={data} custom={custom}>
      {Object.entries(SECTION_Y).map(([k, y]) => (
        <span key={k} id={'sec-' + k.replace(/\s/g, '-')} style={{ position: 'absolute', top: y, left: 0, width: 1, height: 1 }} />
      ))}
      <span id="shisha" style={{ position: 'absolute', top: 5104, left: 0, width: 1, height: 1 }} />
    </Frame>
  )
}
