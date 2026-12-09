// Big Bebas title with a short line under it, used by every part of the menu
import styles from './MenuSectionTitle.module.css'

export default function MenuSectionTitle({ title, subtitle, tone = 'green' }) {
  return (
    <header className={`${styles.header} ${styles[tone]}`}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  )
}
