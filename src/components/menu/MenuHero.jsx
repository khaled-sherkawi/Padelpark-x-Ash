// Menu hero: two Ash cups, crossed by a lime film strip with "Capture your cup" and visitor photos
import { CAPTURE_PHOTOS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import styles from './MenuHero.module.css'

export default function MenuHero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('menu/hero-cups.png')})` }}>
      <div className={styles.stage}>
        <div className={styles.filmStrip} aria-hidden="true"><span className={styles.filmPicture} /></div>
        <span className={styles.filmCorner} aria-hidden="true" />
        {/* on desktop the band is invisible to layout; on smaller screens it lines the title and photos up on the strip */}
        <div className={styles.band}>
          <h1 className={styles.title}>Capture your cup</h1>
          <div className={styles.photos}>
            {CAPTURE_PHOTOS.map((photo) => <img key={photo} src={imageUrl(photo)} alt="A visitor's Ash Lounge cup" />)}
            <svg className={styles.arrow} viewBox="0 0 20 31" aria-hidden="true"><path d="M2.6 2.4l12.5 13.4L3.6 28.4" /></svg>
          </div>
        </div>
      </div>
    </section>
  )
}
