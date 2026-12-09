// Frequently asked questions
import { FAQ } from '../../data/membership.js'
import Accordion from '../ui/Accordion.jsx'
import styles from './FaqSection.module.css'

const ITEMS = FAQ.map((entry) => ({ id: entry.id, title: entry.question, content: entry.answer }))

export default function FaqSection() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Frequently <br />asked <br />questions</h2>
        <span className={styles.rule} aria-hidden="true" />
        <Accordion items={ITEMS} />
      </div>
    </section>
  )
}
