// The member's current plan on Profile, with Cancel / Renew. Without a plan it points to the plans.
import { useEffect, useRef, useState } from 'react'
import { findPlan } from '../../data/plans.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import { savePlan } from '../../services/membershipService.js'
import { formatLongDate } from '../../utils/dates.js'
import Button from '../ui/Button.jsx'
import styles from './MembershipCard.module.css'

export default function MembershipCard({ plan }) {
  const { user, refresh } = useAuth()
  const showToast = useToast()
  const [confirming, setConfirming] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  if (!plan) {
    return (
      <article className={styles.card}>
        <h3 className={styles.name}>No membership yet</h3>
        <p className={styles.empty}>
          {user ? 'Pick a plan to get court discounts, priority booking and free drinks at Ash Lounge.' : 'Log in to see your plan, or explore what each membership includes.'}
        </p>
        <span className={styles.rule} />
        <Button to="/membership#plans" className={styles.options}>View Membership Options</Button>
      </article>
    )
  }

  const details = findPlan(plan.tier)

  // cancelling needs a second tap within 3.5 seconds
  function handleButton() {
    if (plan.cancelled) {
      savePlan(user.email, { ...plan, cancelled: false })
      refresh()
      showToast(`Welcome back! Your ${plan.tier} plan is active again`)
      return
    }
    if (!confirming) {
      setConfirming(true)
      timer.current = setTimeout(() => setConfirming(false), 3500)
      return
    }
    clearTimeout(timer.current)
    setConfirming(false)
    savePlan(user.email, { ...plan, cancelled: true })
    refresh()
    showToast(`Subscription cancelled. You keep your benefits until ${formatLongDate(plan.next)}`)
  }

  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{plan.tier}</h3>
      <p className={styles.tagline}>{details.tagline}</p>
      <ul className={styles.perks}>{details.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>
      <span className={styles.rule} />
      <p className={styles.dueLabel}>{plan.cancelled ? 'Benefits active until:' : 'Next Payment Due:'}</p>
      <p className={styles.dueDate}>{formatLongDate(plan.next)}</p>
      <Button size="small" variant={confirming ? 'danger' : 'green'} className={styles.cancel} onClick={handleButton}>
        {plan.cancelled ? 'Renew Subscription' : confirming ? 'Tap again to cancel' : 'Cancel Subscription'}
      </Button>
    </article>
  )
}
