// Polaroid-style card linking to one of the club's social pages
import { imageUrl } from '../../utils/images.js'
import styles from './SocialCard.module.css'

export default function SocialCard({ label, image, tilt, href, onClick }) {
  const content = (
    <>
      <img src={imageUrl(image)} alt="" />
      <span className={styles.label}>{label}</span>
    </>
  )
  const style = { '--tilt': `${tilt}deg` }
  return href
    ? <a className={styles.card} style={style} href={href} target="_blank" rel="noreferrer" aria-label={label}>{content}</a>
    : <button type="button" className={styles.card} style={style} onClick={onClick} aria-label={label}>{content}</button>
}
