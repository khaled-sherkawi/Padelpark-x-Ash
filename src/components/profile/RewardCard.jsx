// One redeemable drink: cup on top, name, points on the lime band, and "Redeem" once it is affordable.
// Desktop: the cards sit left, middle (big) and right. Clicking a side card glides it to the middle (the
// middle one takes its place); clicking the middle card redeems it. Tablet and phone: every card redeems.
import { imageUrl } from '../../utils/images.js'
import styles from './RewardCard.module.css'

const isDesktop = () => window.matchMedia('(min-width: 1100px)').matches

export default function RewardCard({ reward, place, canAfford, isMember, onRedeem, onBringForward }) {
  function handleClick() {
    if (place !== 'middle' && isDesktop()) onBringForward(reward)
    else onRedeem(reward)
  }
  return (
    <button type="button" className={`${styles.reward} ${styles[place]}`} onClick={handleClick}
      aria-label={place === 'middle' ? `${reward.title}, ${reward.points} Points` : `Show ${reward.title}, ${reward.points} Points`}>
      <span className={styles.inner}>
        <span className={styles.card}><span className={styles.band} /></span>
        <img className={`${styles.cup} ${isMember && !canAfford ? styles.dim : ''}`} src={imageUrl(reward.image)} alt="" />
        <span className={styles.title}>{reward.title}</span>
        <span className={styles.points}>{reward.points} Points</span>
        {isMember && canAfford && <span className={styles.badge}>Redeem</span>}
      </span>
    </button>
  )
}
