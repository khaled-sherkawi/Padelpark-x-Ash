// "My order" pill next to the menu filters: opens the drinks checkout and shows how many drinks are in it
import { useCart } from './cart.jsx'
import { CupIcon } from './ui.jsx'
import { GREEN, LIME, txt } from '../lib/theme.js'

export default function CartButton({ x, y, h = 39.7 }) {
  const { count, openCheckout } = useCart()
  return (
    <button type="button" onClick={openCheckout} aria-label={`My order, ${count} drink${count === 1 ? '' : 's'}`} className="pp-hit pp-chip"
      style={{ position: 'absolute', left: x, top: y, height: h, padding: '0 16px 0 12px', borderRadius: 34, border: 0, cursor: 'pointer', background: LIME, display: 'flex', alignItems: 'center', gap: 8 }}>
      <CupIcon color={GREEN} size={22} />
      <span style={{ ...txt('Poppins|SemiBold', 18), whiteSpace: 'nowrap' }}>My order</span>
      <span style={{ minWidth: 24, height: 24, padding: '0 6px', boxSizing: 'border-box', borderRadius: 12, background: GREEN, ...txt('Poppins|Bold', 13, LIME), lineHeight: '24px', textAlign: 'center' }}>{count}</span>
    </button>
  )
}
