// The lime loyalty card (Figma "Loyalty Card", 595 x 370): member, 8 cup stamps, next reward, points and the
// Bronze / Silver / Gold bars. Everything comes from the signed-in member; guests see an empty card.
import { useAuth } from '../../hooks/useAuth.js'
import { useMemberStats } from '../../hooks/useMemberStats.js'
import { REWARDS } from '../../data/rewards.js'
import { STAMPS_PER_CARD, tierFor } from '../../services/loyaltyService.js'
import styles from './LoyaltyCard.module.css'

// Each tier is 300 points wide: Bronze is always reached, Silver fills from 0 to 300, Gold from 300 to 600
const TIERS = [{ name: 'Bronze', from: -300 }, { name: 'Silver', from: 0 }, { name: 'Gold', from: 300 }]
const progress = (points, from) => Math.max(0, Math.min(1, (points - from) / 300))
const NEXT_TIER = { Bronze: ['Silver', 300], Silver: ['Gold', 600] }

// a stable member number from the email, e.g. #PP-2048
function memberNumber(email = '') {
  let hash = 0
  for (const char of email) hash = (hash * 31 + char.charCodeAt(0)) % 9000
  return `#PP-${1000 + hash}`
}

function CupStamp({ kind }) {
  return (
    <svg className={`${styles.stamp} ${styles[kind]}`} viewBox="0 0 38 38" aria-hidden="true">
      <circle cx="19" cy="19" r="17.9" />
      <g>
        <path d="M14 16.2h11.2v5.6a5.6 5.6 0 0 1-11.2 0z" />
        <path d="M25.2 17.9h1.2a2 2 0 0 1 0 4.5h-1.2" />
        <path d="M17.4 12.3c.8.6 1.6.6 2.4 0s1.6-.6 2.4 0" />
      </g>
    </svg>
  )
}

export default function LoyaltyCard({ className = '' }) {
  const { user } = useAuth()
  const { points, stamps } = useMemberStats()
  const tier = tierFor(points)
  const reward = REWARDS.find((option) => option.points > points) ?? REWARDS[REWARDS.length - 1]
  const left = STAMPS_PER_CARD - stamps

  return (
    <div className={`${styles.card} ${className}`} role="img"
      aria-label={user ? `${user.name}: ${points} loyalty points, ${tier} tier, ${stamps} of 8 stamps` : 'Loyalty card'}>
      <span className={styles.brand}>Padel Park × Ash</span>
      <span className={styles.loyalty}>Loyalty</span>
      <span className={styles.name}>{user ? user.name : 'Log in to start earning'}</span>
      <span className={styles.memberId}>{user ? `Member ${memberNumber(user.email)}  ·  since ${user.since ?? new Date().getFullYear()}` : 'Points and stamps for every booking'}</span>

      <div className={styles.stamps}>
        {Array.from({ length: STAMPS_PER_CARD }, (_, index) => (
          <CupStamp key={index} kind={index < stamps ? 'filled' : 'empty'} />
        ))}
      </div>
      <span className={styles.stampNote}>
        {stamps >= STAMPS_PER_CARD ? '8 / 8 stamps  ·  your next sip is FREE' : `${stamps} / 8 stamps  ·  ${left} more for a FREE sip`}
      </span>

      <div className={styles.reward}>
        <span>Next reward</span>
        <strong>Free {reward.short}</strong>
        <small>at {reward.points} pts</small>
      </div>

      <p className={styles.points}>{points}<span>pts</span></p>
      <span className={styles.tierNote}>{NEXT_TIER[tier] ? `${NEXT_TIER[tier][1] - points} pts to ${NEXT_TIER[tier][0]}` : 'Gold member'}</span>

      {TIERS.map((item, index) => (
        <div key={item.name} className={styles.tier} style={{ left: 34.5 + index * 172.25 }}>
          <span className={styles.bar}><span style={{ width: `${progress(points, item.from) * 100}%` }} /></span>
          <span className={styles.tierName}>{item.name}</span>
        </div>
      ))}
    </div>
  )
}
