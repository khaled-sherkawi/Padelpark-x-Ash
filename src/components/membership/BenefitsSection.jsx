// "Why become a member?": four photos; hovering shows the title, clicking opens the details
import { useState } from 'react'
import { BENEFITS } from '../../data/membership.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import Modal from '../ui/Modal.jsx'
import { scrollToPlans } from './scrollToPlans.js'
import styles from './BenefitsSection.module.css'

export default function BenefitsSection() {
  const [openBenefit, setOpenBenefit] = useState(null)
  const close = () => setOpenBenefit(null)
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Why Become a Member?</h2>
        <p className={styles.intro}>Enjoy exclusive perks, better access, <br />and community that shares your love for padel</p>
        <div className={styles.benefits}>
          {BENEFITS.map((benefit) => (
            <button key={benefit.title} type="button" className={styles.benefit} aria-label={benefit.title} onClick={() => setOpenBenefit(benefit)}>
              <img src={imageUrl(benefit.image)} alt="" />
              <span className={styles.veil} />
              <span className={styles.benefitText}>
                <span className={styles.benefitTitle}>{benefit.title}</span>
                <span className={styles.learnMore}>Learn more →</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Modal open={Boolean(openBenefit)} label={openBenefit?.title} onClose={close}>
        {openBenefit && (
          <div className={styles.details}>
            <img src={imageUrl(openBenefit.image)} alt="" />
            <button type="button" className={styles.close} aria-label="Close" onClick={close}>×</button>
            <h3>{openBenefit.title}</h3>
            <p>{openBenefit.text}</p>
            <Button size="small" className={styles.seePlans} onClick={() => { close(); setTimeout(scrollToPlans, 320) }}>See the plans</Button>
          </div>
        )}
      </Modal>
    </section>
  )
}
