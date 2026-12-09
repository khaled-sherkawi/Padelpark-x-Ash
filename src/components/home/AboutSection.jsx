// "Who are we?": what Padel Park × Ash is, with the Ash cups photo and the round stamp between them
import { imageUrl } from '../../utils/images.js'
import styles from './AboutSection.module.css'

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.content}>
        <article className={styles.card}>
          <h2 className={styles.title}>Who Are We?</h2>
          <p>
            Padel Park × Ash brings padel courts and a specialty coffee lounge together under one roof. Come for a match
            with friends, stay for an iced latte on the terrace, and leave having met a few new people.
          </p>
          <p>
            Our courts welcome every level, from first-timers to tournament players, while Ash serves the drinks that
            turn a game into an evening.
          </p>
        </article>
        <img className={styles.stamp} src={imageUrl('brand/sip-play-repeat-stamp.png')} alt="Sip. Play. Repeat. Meet your people." />
        <div className={styles.photo}>
          <img src={imageUrl('home/cups-on-racket.png')} alt="Ash Lounge cups on a padel racket" />
        </div>
      </div>
    </section>
  )
}
