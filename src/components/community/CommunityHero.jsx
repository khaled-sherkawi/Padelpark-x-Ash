// "Find your people / Join us today" with a fanned stack of three club photos
import { imageUrl } from '../../utils/images.js'
import styles from './CommunityHero.module.css'

const PHOTOS = [
  { image: 'community/hero-match.png', alt: 'Players cheering a match', className: 'back' },
  { image: 'community/hero-tournament.png', alt: 'Tournament winner at Ash Lounge', className: 'side' },
  { image: 'community/hero-handshake.png', alt: 'Two players shaking hands after a game', className: 'front' },
]

export default function CommunityHero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('community/hero-coffee-hand.png')})` }}>
      <div className={styles.content}>
        <h1 className={styles.title}>Find your people</h1>
        <img className={styles.script} src={imageUrl('community/script-join-us-today.png')} alt="Join us today" />
        <div className={styles.photos}>
          {PHOTOS.map((photo) => <img key={photo.image} className={styles[photo.className]} src={imageUrl(photo.image)} alt={photo.alt} />)}
        </div>
      </div>
      <img className={styles.wave} src={imageUrl('community/wave-hero.png')} alt="" />
    </section>
  )
}
