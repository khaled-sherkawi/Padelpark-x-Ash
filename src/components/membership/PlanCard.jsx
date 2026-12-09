// One membership plan: name, perks, monthly and yearly price, and Join Now (also used on Profile)
import Button from '../ui/Button.jsx'
import styles from './PlanCard.module.css'

function CheckIcon() {
  return (
    <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" />
      <path d="M4.6 8.3L7 10.6l4.6-5" />
    </svg>
  )
}

export default function PlanCard({ plan, featured = false, onJoin, actionLabel = 'Join Now' }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      <h3 className={styles.name}>{plan.name}</h3>
      {plan.popular && <span className={styles.popular}>Most Popular</span>}
      <p className={styles.tagline}>{plan.tagline}</p>
      <ul className={styles.perks}>
        {plan.perks.map((perk) => <li key={perk}><CheckIcon />{perk.trim()}</li>)}
      </ul>
      <div className={styles.pricing}>
        <span className={styles.saving}>{plan.yearlySaving}</span>
        <div className={styles.prices}>
          <span><strong>${plan.monthly}</strong>/month</span>
          <span className={styles.divider} />
          <span><strong>${plan.yearly}</strong>/year</span>
        </div>
      </div>
      <Button variant={featured ? 'lime' : 'green'} size="small" className={styles.join} onClick={() => onJoin(plan)}>{actionLabel}</Button>
    </article>
  )
}
