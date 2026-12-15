// Loyalty gauge: a white ring with a lime arc for the points collected toward a free full day
import { FREE_DAY_POINTS } from '../../services/loyaltyService.js'
import styles from './PointsGauge.module.css'

const CENTER = { x: 203.65, y: 204.5 }
const RADIUS = 155
const START = (125.7 * Math.PI) / 180
const SWEEP = (288.6 * Math.PI) / 180

function arc(share) {
  const end = START + SWEEP * Math.max(0.001, share)
  const point = (angle) => `${CENTER.x + RADIUS * Math.cos(angle)} ${CENTER.y + RADIUS * Math.sin(angle)}`
  return `M ${point(START)} A ${RADIUS} ${RADIUS} 0 ${end - START > Math.PI ? 1 : 0} 1 ${point(end)}`
}

export default function PointsGauge({ points }) {
  const share = Math.min(1, points / FREE_DAY_POINTS)
  return (
    <div className={styles.gauge} role="img" aria-label={`${points} of ${FREE_DAY_POINTS} points`}>
      <svg viewBox="0 0 408 420" aria-hidden="true">
        <path d={arc(1)} className={styles.track} />
        {share > 0 && <path d={arc(share)} className={styles.progress} />}
      </svg>
      <p className={styles.points}>{points}</p>
      <span className={styles.line} />
      <p className={styles.goal}>{FREE_DAY_POINTS}</p>
      <p className={styles.percent}>{Math.round(share * 100)}%</p>
      <p className={styles.caption}>Till your next free <br />full day at PadelPark</p>
    </div>
  )
}
