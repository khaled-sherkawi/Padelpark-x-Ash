// List of questions (or any rows) where one opens at a time and pushes the rows below it down.
// items: [{ id, title, content }]. `renderTitle` can draw a richer closed row (Profile subscriptions do).
import { useState } from 'react'
import { ChevronIcon } from './Icons.jsx'
import styles from './Accordion.module.css'

export default function Accordion({ items, initialOpen = null, tone = 'outline', className = '' }) {
  const [openId, setOpenId] = useState(initialOpen)
  return (
    <div className={`${styles.accordion} ${styles[tone]} ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <button type="button" className={styles.header} aria-expanded={isOpen} aria-controls={`${item.id}-panel`}
              onClick={() => setOpenId(isOpen ? null : item.id)}>
              <span className={styles.title}>{item.title}</span>
              <ChevronIcon className={styles.chevron} />
            </button>
            <div id={`${item.id}-panel`} className={styles.panel} role="region" aria-hidden={!isOpen}>
              <div className={styles.panelInner}>
                <div className={styles.content}>{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
