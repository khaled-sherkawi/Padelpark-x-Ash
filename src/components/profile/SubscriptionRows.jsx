// Contents of the Profile subscription rows: booking history, billing, payment method, plan, details
import { findPlan } from '../../data/plans.js'
import { bookingSummary } from '../../services/bookingService.js'
import { downloadReceipt } from '../../services/receiptService.js'
import { formatLongDate } from '../../utils/dates.js'
import Button from '../ui/Button.jsx'
import IconButton from '../ui/IconButton.jsx'
import { DownloadIcon } from '../ui/Icons.jsx'
import styles from './SubscriptionRows.module.css'

export const paymentLabel = (method) => (method === 'door' ? 'At the door' : 'Visa')

function LogInFirst({ what }) {
  return (
    <div>
      <p className={styles.line}>Log in to see your {what}.</p>
      <Button size="small" to="/login">Log in</Button>
    </div>
  )
}

function BookingHistory({ bookings }) {
  if (!bookings.length) {
    return (
      <div>
        <p className={styles.line}>No court bookings yet.</p>
        <Button size="small" to="/court-booking">Book a court</Button>
      </div>
    )
  }
  return bookings.map((booking) => (
    <div key={booking.createdAt} className={`${styles.row} ${styles.booking}`}>
      <span className={styles.wide}><b>{booking.court}</b><br />{booking.dateLabel} · {booking.time} · {booking.durationLabel}</span>
      <span>{booking.players} player{booking.players > 1 ? 's' : ''}<br />{booking.payment === 'visa' ? `Visa •••• ${booking.cardLast4}` : 'At the door'}</span>
      <b>${booking.total}</b>
      <IconButton label="Download receipt" size={36} onClick={() => downloadReceipt(bookingSummary(booking))}><DownloadIcon size={18} /></IconButton>
    </div>
  ))
}

const planPrice = (plan) => {
  const details = findPlan(plan.tier)
  return plan.billing === 'year' ? details.yearly : details.monthly
}

export function subscriptionRows({ user, plan, bookings, points, paymentMethod, onPaymentChange }) {
  const signedOut = (what) => <LogInFirst what={what} />
  return [
    { id: 'bookings', title: 'Booking History', content: !user ? signedOut('court bookings') : <BookingHistory bookings={bookings} /> },
    {
      id: 'billing',
      title: 'Billing History',
      content: !user ? signedOut('payments') : !plan ? <p>No membership payments yet.</p> : (
        <>
          <div className={`${styles.row} ${styles.first} ${styles.head}`}><span>Date</span><span>Plan</span><span>Amount</span></div>
          <div className={styles.row}><span>{formatLongDate(plan.since)}</span><span>{plan.tier}, {plan.billing === 'year' ? 'yearly' : 'monthly'}</span><span>${planPrice(plan)}</span></div>
        </>
      ),
    },
    {
      id: 'payment',
      title: 'Change Payment Method',
      content: !user ? signedOut('payment method') : (
        <div>
          <p className={styles.line}>How would you like to pay for your plan and court bookings?</p>
          {['door', 'visa'].map((method) => (
            <button key={method} type="button" className={`${styles.method} ${paymentMethod === method ? styles.methodOn : ''}`} onClick={() => onPaymentChange(method)}>
              {paymentLabel(method)}
            </button>
          ))}
        </div>
      ),
    },
    {
      id: 'manage',
      title: 'Manage Subscription',
      content: !user ? signedOut('subscription') : !plan ? (
        <div><p className={styles.line}>You don't have a membership yet.</p><Button size="small" to="/membership#plans">View Membership Options</Button></div>
      ) : (
        <div>
          <p className={styles.line}>Current plan: <b>{plan.tier}</b>, ${planPrice(plan)}/{plan.billing === 'year' ? 'year' : 'month'}{plan.cancelled ? ' (cancelled)' : ''}. Switch to another plan anytime; the new price starts on your next billing date.</p>
          <Button size="small" to="/membership#plans">Change plan</Button>
        </div>
      ),
    },
    {
      id: 'details',
      title: 'More Subscription Details',
      content: !user ? signedOut('account details') : (
        <div>
          <div className={`${styles.row} ${styles.first}`}><span>Membership</span><b>{plan ? plan.tier : 'None yet'}</b></div>
          {plan && <div className={styles.row}><span>Member since</span><b>{formatLongDate(plan.since)}</b></div>}
          {plan && <div className={styles.row}><span>{plan.cancelled ? 'Ends on' : 'Renews on'}</span><b>{formatLongDate(plan.next)}</b></div>}
          <div className={styles.row}><span>Loyalty points</span><b>{points}</b></div>
          <div className={styles.row}><span>Payment method</span><b>{paymentLabel(paymentMethod)}</b></div>
          <div className={styles.row}><span>Court bookings</span><b>{bookings.length}</b></div>
        </div>
      ),
    },
  ]
}

