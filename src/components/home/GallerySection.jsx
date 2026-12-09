// "Tap to see your picture": visitor photos fanned along a lime strip; tapping one shows it large
import { useState } from 'react'
import { GALLERY_PHOTOS } from '../../data/galleryPhotos.js'
import { imageUrl } from '../../utils/images.js'
import BlurredBall from '../ui/BlurredBall.jsx'
import Lightbox from '../ui/Lightbox.jsx'
import styles from './GallerySection.module.css'

export default function GallerySection() {
  const [openPhoto, setOpenPhoto] = useState(null)
  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.strip}>
        <BlurredBall size={81} style={{ left: 308, top: -32 }} className={styles.ball} />
        <span className={styles.corner} aria-hidden="true" />
        <span className={styles.band} aria-hidden="true" />
        {GALLERY_PHOTOS.map((photo) => (
          <button key={photo.id} type="button" className={styles.photo} aria-label="Open this picture"
            onClick={() => setOpenPhoto({ src: imageUrl(photo.image), alt: 'Your picture' })}
            style={{
              left: photo.x - (photo.width ?? 117.9) / 2,
              top: 105 - (photo.height ?? 149.1) / 2 + (photo.y ?? 0),
              width: photo.width ?? 117.9,
              height: photo.height ?? 149.1,
              '--tilt': `${photo.tilt}deg`,
            }}>
            <img src={imageUrl(photo.image)} alt="" />
          </button>
        ))}
        <div className={styles.glass}>
          <p className={styles.caption}>Tap to see your picture.</p>
        </div>
      </div>
      <Lightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </section>
  )
}
