// The lime loyalty card: the member's points and how far they are through Bronze, Silver and Gold
import { useAuth } from '../../hooks/useAuth.js'
import { useMemberStats } from '../../hooks/useMemberStats.js'
import { tierFor } from '../../services/loyaltyService.js'
import styles from './LoyaltyCard.module.css'

// Each tier is 300 points wide: Bronze is always reached, Silver fills from 0 to 300, Gold from 300 to 600
const TIERS = [{ name: 'Bronze', from: -300 }, { name: 'Silver', from: 0 }, { name: 'Gold', from: 300 }]
const progress = (points, from) => Math.max(0, Math.min(1, (points - from) / 300))

export default function LoyaltyCard({ className = '' }) {
  const { user } = useAuth()
  const { points } = useMemberStats()

  return (
    <div className={`${styles.card} ${className}`} role="img"
      aria-label={user ? `${points} loyalty points, ${tierFor(points)} tier` : 'Loyalty card'}>
      {!user && <span className={styles.hint}>Log in to start earning points</span>}
      <span className={styles.brand}>Loyalty</span>
      <p className={styles.points}>{points}<span>pts</span></p>
      <div className={styles.tiers}>
        {TIERS.map((tier) => (
          <div key={tier.name} className={styles.tier}>
            <span className={styles.bar}><span style={{ width: `${progress(points, tier.from) * 100}%` }} /></span>
            <span className={styles.tierName}>{tier.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
