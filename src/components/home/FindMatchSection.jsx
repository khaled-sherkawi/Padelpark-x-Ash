// "Your next match": find players at your level, with an open match on the court illustration
import { Link } from 'react-router-dom'
import { imageUrl } from '../../utils/images.js'
import { CalendarIcon } from '../ui/Icons.jsx'
import styles from './FindMatchSection.module.css'

const MEMBER_PHOTOS = ['people/member-1.png', 'people/member-2.png', 'people/member-3.png']

export default function FindMatchSection() {
  return (
    <section id="find-a-match" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h2 className={styles.title}>
            Your next match.
            <img className={styles.script} src={imageUrl('home/script-your-kind-of-people.png')} alt="Your kind of people." />
          </h2>
          <p className={styles.intro}>Flying solo? Find players at your level and get on court.</p>
          <div className={styles.actions}>
            <Link to="/community" className={styles.findButton}>Find a Match <span aria-hidden="true">→</span></Link>
            <Link to="/community" className={styles.createLink}>Create a match <span aria-hidden="true">+</span></Link>
          </div>
          <div className={styles.players}>
            <div className={styles.faces}>
              {MEMBER_PHOTOS.map((photo) => <img key={photo} src={imageUrl(photo)} alt="" />)}
            </div>
            <p><strong>1,200+ players</strong><br />Good games. Great company.</p>
          </div>
        </div>

        <div className={styles.court}>
          <img className={styles.courtImage} src={imageUrl('home/court-3d.png')} alt="Padel court" />
          <img className={styles.racket} src={imageUrl('home/racket-3d.png')} alt="" />
          <div className={styles.openMatch}>
            <CalendarIcon color="#0a2a22" />
            <div>
              <p className={styles.matchTime}>Tonight . 7:00 PM</p>
              <p className={styles.matchLevel}>Intermediate</p>
              <span className={styles.spots}>1 spot open</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
