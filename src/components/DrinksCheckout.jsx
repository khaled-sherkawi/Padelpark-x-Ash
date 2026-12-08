// Drinks checkout: the same summary card as court bookings, with quantity controls for each drink.
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SummaryModal from './Summary.jsx'
import { useCart } from './cart.jsx'
import { fmtPrice, orderSummary } from '../lib/orders.js'
import { addOrder, getSession, nextReceiptNo } from '../lib/account.js'
import { Button } from './ui.jsx'
import { GREEN, LIME, txt } from '../lib/theme.js'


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
  const [no, setNo] = useState('')
  // each time the checkout opens with drinks in it, it gets its own receipt number
  useEffect(() => { if (open && items.length && !no) setNo(nextReceiptNo('ASH')) }, [open, items.length, no])
  const summary = orderSummary(items, no, Date.now())
  const empty = !items.length
  const place = () => {
    if (getSession()) addOrder({ ...summary, items })
    clear(); onClose(); setNo('')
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
