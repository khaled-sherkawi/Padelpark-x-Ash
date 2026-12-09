// Top of the homepage: court photo, the iced latte and the player on each side, the title and the booking bar
import { imageUrl } from '../../utils/images.js'
import BookingBar from './BookingBar.jsx'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('home/hero-courts.png')})` }}>
      <div className={styles.stage}>
        <div className={styles.lattePhoto}>
          <img src={imageUrl('home/hero-iced-latte.png')} alt="Iced Spanish latte at Ash Lounge" />
        </div>
        <div className={styles.ball}>
          <img src={imageUrl('home/hero-ball.png')} alt="" />
        </div>

        <div className={styles.playerArt} aria-hidden="true">
          <img className={styles.shape} src={imageUrl('home/hero-shape.svg')} alt="" />
          <img className={styles.shapeRing} src={imageUrl('home/hero-shape-ring.svg')} alt="" />
          <img className={styles.player} src={imageUrl('home/hero-player.png')} alt="" />
        </div>

        <h1 className={styles.title}>
          PadelPark
          <img className={styles.titleScript} src={imageUrl('home/script-ash-lounge.png')} alt="× Ash Lounge" />
        </h1>

        <div className={styles.booking}>
          <BookingBar />
        </div>
      </div>
    </section>
  )
}
