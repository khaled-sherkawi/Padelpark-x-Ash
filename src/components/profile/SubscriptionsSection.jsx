// "Subscriptions": the member's plan card beside the account rows (booking history and more)
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { useMemberStats } from '../../hooks/useMemberStats.js'
import { useToast } from '../../hooks/useToast.js'
import { readJSON, writeJSON } from '../../services/storage.js'
import { imageUrl } from '../../utils/images.js'
import Accordion from '../ui/Accordion.jsx'
import Button from '../ui/Button.jsx'
import MembershipCard from './MembershipCard.jsx'
import { paymentLabel, subscriptionRows } from './SubscriptionRows.jsx'
import styles from './SubscriptionsSection.module.css'

export default function SubscriptionsSection() {
  const { user } = useAuth()
  const { plan, bookings, points } = useMemberStats()
  const showToast = useToast()
  const { hash } = useLocation()
  const [paymentMethod, setPaymentMethod] = useState(() => readJSON('pp-pay', 'door'))

  // coming from a confirmed booking (/profile#bookings): Booking History opens and comes into view
  const openBookings = hash === '#bookings'
  useEffect(() => {
    if (!openBookings) return undefined
    const timer = setTimeout(() => document.getElementById('bookings')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400)
    return () => clearTimeout(timer)
  }, [openBookings])

  function changePayment(method) {
    setPaymentMethod(method)
    writeJSON('pp-pay', method)
    showToast(`Payment method: ${paymentLabel(method)}`)
  }

  const rows = subscriptionRows({ user, plan: user ? plan : null, bookings: user ? bookings : [], points, paymentMethod, onPaymentChange: changePayment })

  return (
    <section className={styles.section} style={{ backgroundImage: `url(${imageUrl('profile/subscriptions-player.png')})` }}>
      <img className={styles.wave} src={imageUrl('profile/wave-subscriptions.png')} alt="" />
      <div className={styles.content}>
        <h2 className={styles.title}>Subscriptions</h2>
        <p className={styles.subtitle}>Check your current subscriptions.</p>
        <div className={styles.layout}>
          <MembershipCard plan={user ? plan : null} />
          <div id="bookings" className={styles.rowsSide}>
            <Accordion items={rows} tone="filled" initialOpen={openBookings ? 'bookings' : null} className={styles.rows} />
            <Button to="/membership#plans" className={styles.options}>View Membership Options</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
