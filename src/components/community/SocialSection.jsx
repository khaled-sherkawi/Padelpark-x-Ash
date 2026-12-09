// "Find us here": Instagram, Facebook and X cards
import { useToast } from '../../hooks/useToast.js'
import { CONTACT } from '../../data/navigation.js'
import { imageUrl } from '../../utils/images.js'
import SocialCard from './SocialCard.jsx'
import styles from './SocialSection.module.css'

export default function SocialSection() {
  const showToast = useToast()
  return (
    <section id="find-us" className={styles.section}>
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 className={styles.title}>Find us here</h2>
          <p className={styles.intro}>Become part of a community, join today.</p>
        </header>
        <div className={styles.cards}>
          <SocialCard label="Instagram" image="community/social-instagram.png" tilt={-3.3} href={CONTACT.instagram} />
          <SocialCard label="Facebook" image="community/social-facebook.png" tilt={4} href={CONTACT.facebook} />
          <SocialCard label="X" image="community/social-x.png" tilt={-0.8}
            onClick={() => showToast('Our X page is coming soon. Follow us on Instagram @padelpark_lb')} />
        </div>
      </div>
      <img className={styles.wave} src={imageUrl('community/wave-reviews.png')} alt="" />
    </section>
  )
}
