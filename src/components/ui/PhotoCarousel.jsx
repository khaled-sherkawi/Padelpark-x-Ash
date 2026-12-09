// Looping row of equal photo cards. The arrows slide it one card at a time; tapping a photo opens it large.
// photos: [{ src, alt }]. Shows 4 cards on desktop, 2 on tablet, 1 on phone.
import { useState } from 'react'
import Lightbox from './Lightbox.jsx'
import { SlideArrowIcon } from './Icons.jsx'
import styles from './PhotoCarousel.module.css'

export default function PhotoCarousel({ photos, className = '' }) {
  const count = photos.length
  // the photos are drawn three times so the row can keep sliding in both directions
  const [position, setPosition] = useState(count)
  const [animate, setAnimate] = useState(true)
  const [openPhoto, setOpenPhoto] = useState(null)

  const slide = (step) => { setAnimate(true); setPosition((p) => p + step) }

  // after sliding into the first or last copy, jump back to the middle copy without animation
  const recentre = () => {
    if (position < count || position >= 2 * count) {
      setAnimate(false)
      setPosition(((position % count) + count) % count + count)
    }
  }

  return (
    <div className={`${styles.carousel} ${className}`}>
      <button type="button" className={`${styles.arrow} ${styles.previous}`} aria-label="Previous photos" onClick={() => slide(-1)}>
        <SlideArrowIcon direction="left" />
      </button>
      <div className={styles.window}>
        <ul className={styles.track} onTransitionEnd={recentre}
          style={{ '--position': position, transition: animate ? undefined : 'none' }}>
          {[...photos, ...photos, ...photos].map((photo, index) => (
            <li key={index} className={styles.slide}>
              <button type="button" className={styles.card} aria-label={photo.alt} onClick={() => setOpenPhoto(photo)}
                tabIndex={index >= position && index < position + 4 ? 0 : -1}>
                <img src={photo.src} alt="" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next photos" onClick={() => slide(1)}>
        <SlideArrowIcon />
      </button>
      <Lightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </div>
  )
}
