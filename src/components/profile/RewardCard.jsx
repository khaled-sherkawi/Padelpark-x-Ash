// One redeemable drink: cup on top, name, points on the lime band, and "Redeem" once it is affordable
import { imageUrl } from '../../utils/images.js'
import styles from './RewardCard.module.css'

export default function RewardCard({ reward, canAfford, isMember, onRedeem }) {
  return (
    <button type="button" className={`${styles.reward} ${styles[reward.size]} ${styles[reward.place]}`} onClick={() => onRedeem(reward)}
      aria-label={`${reward.title}, ${reward.points} Points`}>
      <span className={styles.card}><span className={styles.band} /></span>
      <img className={`${styles.cup} ${isMember && !canAfford ? styles.dim : ''}`} src={imageUrl(reward.image)} alt="" />
      <span className={styles.title}>{reward.title}</span>
      <span className={styles.points}>{reward.points} Points</span>
      {isMember && canAfford && <span className={styles.badge}>Redeem</span>}
    </button>
  )
}
