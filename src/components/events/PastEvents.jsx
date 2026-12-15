// "Past events / Relive the vibes": one big photo and four small ones; tapping a photo shows it large,
// "+120 photos" opens our Instagram
import { useState } from 'react'
import { PAST_PHOTOS } from '../../data/events.js'
import { imageUrl } from '../../utils/images.js'
import Lightbox from '../ui/Lightbox.jsx'
import styles from './PastEvents.module.css'

export default function PastEvents() {
  const [photo, setPhoto] = useState(null)
  const [big, ...small] = PAST_PHOTOS
  const last = small[small.length - 1]

  return (
    <section className={styles.section} aria-labelledby="past-events-title">
      <div className={styles.content}>
        <h2 id="past-events-title" className={styles.title}>Past events</h2>
        <img className={styles.script} src={imageUrl('events/script-relive-the-vibes.png')} alt="Relive the vibes" />
        <p className={styles.note}>Tag us @padelpark_lb &amp; @ashlounge.lb to get featured.</p>

        <div className={styles.gallery}>
          {[big, ...small.slice(0, -1)].map((item, index) => (
            <button key={item.id} type="button" className={`${styles.tile} ${index === 0 ? styles.big : ''}`} aria-label={`Open: ${item.alt}`}
              onClick={() => setPhoto({ src: imageUrl(item.image), alt: item.alt })}>
              <img src={imageUrl(item.image)} alt="" />
            </button>
          ))}
          <a className={`${styles.tile} ${styles.more}`} href="https://instagram.com/padelpark_lb" target="_blank" rel="noreferrer" aria-label="See 120 more photos on Instagram">
            <img src={imageUrl(last.image)} alt="" />
            <span className={styles.moreText}>+120<br />PHOTOS</span>
          </a>
        </div>
      </div>
      <Lightbox photo={photo} onClose={() => setPhoto(null)} />
    </section>
  )
}
