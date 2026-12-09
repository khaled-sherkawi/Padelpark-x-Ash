// Round member photo, or their initials on lime when there is no photo
import { initials } from '../../utils/names.js'
import styles from './Avatar.module.css'

export default function Avatar({ name, photo, size = 40, ring = 0, className = '' }) {
  return (
    <span className={`${styles.avatar} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.5, boxShadow: ring ? `0 0 0 ${ring}px var(--white)` : undefined }}>
      {photo ? <img src={photo} alt="" /> : <span>{initials(name)}</span>}
    </span>
  )
}
