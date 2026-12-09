// "Loyalty points / We give back to you": rewards to redeem and the points gauge
import { useNavigate } from 'react-router-dom'
import { REWARDS } from '../../data/rewards.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useMemberStats } from '../../hooks/useMemberStats.js'
import { useToast } from '../../hooks/useToast.js'
import { spendPoints } from '../../services/loyaltyService.js'
import { imageUrl } from '../../utils/images.js'
import PointsGauge from './PointsGauge.jsx'
import RewardCard from './RewardCard.jsx'
import styles from './LoyaltySection.module.css'

const redeemCode = () => `ASH-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

export default function LoyaltySection() {
  const { user, refresh } = useAuth()
  const { points } = useMemberStats()
  const showToast = useToast()
  const navigate = useNavigate()
  const memberPoints = user ? points : 0

  function redeem(reward) {
    if (!user) { showToast('Log in to collect points and redeem rewards'); navigate('/login'); return }
    if (points < reward.points) {
      showToast(`You need ${reward.points - points} more points for a ${reward.title}. Every court booking earns 50`)
      return
    }
    if (!spendPoints(user.email, reward.points)) return
    refresh()
    showToast(`${reward.title} redeemed! Show this profile at the Ash Lounge counter. Code ${redeemCode()}`)
  }

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.rewardsSide}>
          <h2 className={styles.title}>
            Loyalty Points
            <img src={imageUrl('profile/script-we-give-back.png')} alt="We give back to you" />
          </h2>
          <div className={styles.rewards}>
            {REWARDS.map((reward) => (
              <RewardCard key={reward.id} reward={reward} isMember={Boolean(user)} canAfford={points >= reward.points} onRedeem={redeem} />
            ))}
          </div>
          <p className={styles.note}>Rewards within your current point budget</p>
        </div>
        <div className={styles.gaugeSide}>
          <p className={styles.intro}>Check your current balance and get rewards.</p>
          <PointsGauge points={memberPoints} />
        </div>
      </div>
    </section>
  )
}
