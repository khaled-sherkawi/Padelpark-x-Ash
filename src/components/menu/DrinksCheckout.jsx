// Drinks checkout: the same summary card as court bookings, with a quantity control for each drink
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { useCart } from '../../hooks/useCart.js'
import { useToast } from '../../hooks/useToast.js'
import { recordOrder } from '../../services/loyaltyService.js'
import { nextReceiptNumber } from '../../services/receiptService.js'
import { formatPrice, formatTotal } from '../../utils/money.js'
import SummaryDialog from '../checkout/SummaryDialog.jsx'
import Button from '../ui/Button.jsx'
import QuantityStepper from './QuantityStepper.jsx'
import styles from './DrinksCheckout.module.css'

function orderSummary(items, number) {
  return {
    title: 'Your drinks',
    receiptHeading: 'ORDER RECEIPT',
    number,
    createdAt: Date.now(),
    rows: [
      ['Drinks', String(items.reduce((sum, item) => sum + item.qty, 0))],
      ['Pick up', 'Ash Lounge counter'],
      ['Payment', 'At the counter'],
    ],
    total: formatTotal(items),
    note: 'Show this receipt at the Ash Lounge counter and pay when you pick up.',
  }
}

export default function DrinksCheckout({ open, onClose }) {
  const { items, setQuantity, clear } = useCart()
  const { user, refresh } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [receiptNumber, setReceiptNumber] = useState('')
  const isEmpty = items.length === 0

  // every checkout with drinks in it gets its own receipt number
  useEffect(() => {
    if (open && !isEmpty && !receiptNumber) setReceiptNumber(nextReceiptNumber('ASH'))
  }, [open, isEmpty, receiptNumber])

  const summary = orderSummary(items, receiptNumber)

  function placeOrder() {
    if (user) { recordOrder(user.email, { ...summary, items }); refresh() }
    clear()
    onClose()
    setReceiptNumber('')
    showToast(`Order ${summary.number} placed! It will be ready at the Ash Lounge counter in about 10 minutes`)
  }

  return (
    <SummaryDialog open={open} summary={summary} onClose={onClose} onConfirm={placeOrder} confirmLabel="Place order"
      backLabel={isEmpty ? 'Close' : 'Keep browsing'} canConfirm={!isEmpty}
      intro={isEmpty ? 'Your cart is empty.' : 'Check your drinks before placing the order.'}>
      {isEmpty ? (
        <div className={styles.empty}>
          <Button size="small" onClick={() => { onClose(); navigate('/products') }}>Browse the menu</Button>
        </div>
      ) : items.map((item) => (
        <div key={item.name} className={styles.item}>
          <span className={styles.name}>{item.name}</span>
          <QuantityStepper value={item.qty} label={item.name} onChange={(qty) => setQuantity(item.name, qty)} />
          <span className={styles.price}>{formatPrice(item.price * item.qty)}</span>
        </div>
      ))}
    </SummaryDialog>
  )
}
