// Soft, out-of-focus tennis ball used as decoration behind sections
import styles from './BlurredBall.module.css'

export default function BlurredBall({ size, style, className = '' }) {
  return <span aria-hidden="true" className={`${styles.ball} ${className}`} style={{ width: size, height: size, ...style }} />
}
