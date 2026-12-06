// Drinks checkout: the same summary card as court bookings, with quantity controls for each drink.
import { useNavigate } from 'react-router-dom'
import SummaryModal from './Summary.jsx'
import { useCart, cartTotal, fmtPrice } from './cart.jsx'
import { addOrder, getSession } from './account.js'
import { Button, GREEN, LIME, txt } from './ui.jsx'

export const orderSummary = (items, at) => ({
  title: 'Your drinks',
  receiptTitle: 'ORDER RECEIPT',
  no: `ASH-${String(at).slice(-6)}`,
  at,
  rows: [['Drinks', String(items.reduce((s, i) => s + i.qty, 0))], ['Pick up', 'Ash Lounge counter'], ['Payment', 'At the counter']],
  total: cartTotal(items),
  note: 'Show this receipt at the Ash Lounge counter and pay when you pick up.',
})

function Stepper({ value, onChange, label }) {
  const btn = { width: 30, height: 30, borderRadius: '50%', border: 0, cursor: 'pointer', background: GREEN, ...txt('Poppins|Bold', 16, LIME), lineHeight: '30px', padding: 0 }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <button type="button" className="pp-hit" aria-label={`One less ${label}`} onClick={() => onChange(value - 1)} style={btn}>−</button>
      <span style={{ ...txt('Poppins|Bold', 16), minWidth: 18, textAlign: 'center' }}>{value}</span>
      <button type="button" className="pp-hit" aria-label={`One more ${label}`} onClick={() => onChange(value + 1)} style={btn}>+</button>
    </span>
  )
}

export default function DrinksCheckout({ open, onClose }) {
  const { items, setQty, clear, toast } = useCart()
  const navigate = useNavigate()
  const summary = orderSummary(items, Date.now())
  const empty = !items.length
  const place = () => {
    if (getSession()) addOrder({ ...summary, items })
    clear(); onClose()
    toast(`Order ${summary.no} placed! It will be ready at the Ash Lounge counter in about 10 minutes`)
  }
  return (
    <SummaryModal open={open} summary={summary} onClose={onClose} backLabel={empty ? 'Close' : 'Keep browsing'} canConfirm={!empty}
      intro={empty ? 'Your cart is empty.' : 'Check your drinks before placing the order.'} onConfirm={place} confirmLabel="Place order">
      {empty ? (
        <div style={{ padding: '6px 0 18px' }}>
          <Button size="sm" onClick={() => { onClose(); navigate('/products') }}>Browse the menu</Button>
        </div>
      ) : items.map((i) => (
        <div key={i.name} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderTop: '1px solid rgba(1,77,60,0.15)' }}>
          <span style={{ ...txt('Poppins|SemiBold', 16), flex: 1 }}>{i.name}</span>
          <Stepper value={i.qty} label={i.name} onChange={(q) => setQty(i.name, q)} />
          <span style={{ ...txt('Poppins|Bold', 16), width: 120, textAlign: 'right' }}>{fmtPrice(i.price * i.qty)}</span>
        </div>
      ))}
    </SummaryModal>
  )
}
