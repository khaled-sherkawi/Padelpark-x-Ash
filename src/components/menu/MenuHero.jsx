// Menu hero: two Ash cups, crossed by a lime film strip with "Capture your cup" and visitor photos.
// The photos scroll: the arrow moves to the next ones (and back to the start at the end); on tablet and phone you swipe.
import { useRef } from 'react'
import { CAPTURE_PHOTOS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import styles from './MenuHero.module.css'

export default function MenuHero() {
  const track = useRef(null)

  const showNext = () => {
    const row = track.current
    if (!row) return
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0
    row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + row.clientWidth + gap, behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('menu/hero-cups.png')})` }}>
      <div className={styles.stage}>
        <div className={styles.filmStrip} aria-hidden="true"><span className={styles.filmPicture} /></div>
        <span className={styles.filmCorner} aria-hidden="true" />
        {/* desktop: the film strip exactly as drawn in Figma (its three tilted layers, sprocket holes and corner) */}
        <img className={styles.stripArt} src={imageUrl('menu/film-strip.png')} alt="" aria-hidden="true" />
        {/* on desktop the band is invisible to layout; on smaller screens it lines the title and photos up on the strip */}
        <div className={styles.band}>
          <h1 className={styles.title}>Capture your cup</h1>
          <div className={styles.photos}>
            <div ref={track} className={styles.track} tabIndex={0} aria-label="Visitors' Ash Lounge cups">
              {CAPTURE_PHOTOS.map((photo) => <img key={photo} src={imageUrl(photo)} alt="A visitor's Ash Lounge cup" draggable={false} />)}
            </div>
            <button type="button" className={styles.arrow} onClick={showNext} aria-label="More photos">
              <svg viewBox="0 0 20 31" aria-hidden="true"><path d="M2.6 2.4l12.5 13.4L3.6 28.4" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
