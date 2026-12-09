// "padel park × ash lounge" logo pair, used in the navigation and the footer
import { Link } from 'react-router-dom'
import { imageUrl } from '../../utils/images.js'
import styles from './BrandLogos.module.css'

export default function BrandLogos({ size = 'small' }) {
  return (
    <Link to="/" className={`${styles.logos} ${styles[size]}`} aria-label="Padel Park × Ash Lounge, home">
      <img className={styles.padel} src={imageUrl('brand/padel-park-logo-large.png')} alt="Padel Park" />
      <span className={styles.times} aria-hidden="true">×</span>
      <img className={styles.ash} src={imageUrl('brand/ash-lounge-logo-large.png')} alt="Ash Lounge" />
    </Link>
  )
}
