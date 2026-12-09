// "Shisha lounge": three shisha options on the lime band at the bottom of the menu
import { formatLira, SHISHA } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import AddCircle from './AddCircle.jsx'
import styles from './ShishaSection.module.css'

export default function ShishaSection() {
  return (
    <section id="shisha" className={styles.section}>
      <img className={styles.wave} src={imageUrl('menu/wave-cream-edge.svg')} alt="" />
      <div className={styles.stage}>
        <h2 className={styles.title}>
          SHISHA
          <img src={imageUrl('menu/lounge-script.png')} alt="lounge" />
        </h2>
        <div className={styles.options}>
          {SHISHA.map((option) => (
            <article key={option.name} className={styles.option}>
              <h3>{option.name}</h3>
              <p>{formatLira(option.price)}</p>
              <AddCircle name={`Shisha ${option.name}`} price={option.price} variant="leaf" className={styles.add} />
            </article>
          ))}
        </div>
        <div className={styles.hookah}><img src={imageUrl('menu/shisha-hookah.png')} alt="" /></div>
      </div>
    </section>
  )
}
