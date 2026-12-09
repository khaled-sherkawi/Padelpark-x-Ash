// "Play. Earn. Enjoy more.": how the loyalty program works, next to the Ash Lounge photo
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import styles from './RewardsSection.module.css'

const STEPS = [
  { title: 'PLAY', text: 'Book courts & play' },
  { title: 'EARN POINTS', text: 'Collect points' },
  { title: 'GET REWARDS', text: 'Unlock benefits' },
]

export default function RewardsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.photos}>
          <img className={styles.lounge} src={imageUrl('home/ash-lounge-night.png')} alt="Ash Lounge terrace at night" />
          <img className={styles.player} src={imageUrl('home/player-with-ball.png')} alt="" />
        </div>
        <div className={styles.text}>
          <h2 className={styles.title}>
            Play. Earn. Enjoy More.
            <img className={styles.script} src={imageUrl('home/script-every-visit-counts.png')} alt="Every visit counts." />
          </h2>
          <p className={styles.intro}>
            Good games deserve great rewards.Collect points on the court and at Ash, then turn your visits into something extra.
          </p>
          <ol className={styles.steps}>
            {STEPS.map((step) => (
              <li key={step.title} className={styles.step}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <Button to="/membership" className={styles.button}>Join Loyalty Program</Button>
        </div>
      </div>
    </section>
  )
}
