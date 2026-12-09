// "Let us Connect": photos from the community and a link to join it
import { CONNECT_PHOTOS } from '../../data/connectPhotos.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import PhotoCarousel from '../ui/PhotoCarousel.jsx'
import styles from './ConnectSection.module.css'

export default function ConnectSection() {
  return (
    <section id="connect" className={styles.section}>
      <div className={`container ${styles.content}`}>
        <img className={styles.racket} src={imageUrl('home/racket-splash.png')} alt="" />
        <h2 className={styles.title}>Let us <span>Connect</span></h2>
        <PhotoCarousel photos={CONNECT_PHOTOS} className={styles.photos} />
        <Button to="/community" className={styles.join}>Join Community</Button>
      </div>
    </section>
  )
}
