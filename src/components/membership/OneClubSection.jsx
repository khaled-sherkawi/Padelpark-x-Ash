// "One club / Two experiences": the courts and Ash Lounge side by side
import { imageUrl } from '../../utils/images.js'
import styles from './OneClubSection.module.css'

export default function OneClubSection() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h2 className={styles.title}>
            One Club
            <img src={imageUrl('membership/script-two-experiences.png')} alt="Two experiences" />
          </h2>
          <p className={styles.intro}>One membership, court action <br />and lounge relaxation.</p>
        </div>
        <img className={styles.photo} src={imageUrl('membership/match-at-night.png')} alt="A match on the courts at night" />
        <img className={styles.photo} src={imageUrl('membership/ash-cup.png')} alt="An Ash Lounge cup among plants" />
      </div>
    </section>
  )
}
