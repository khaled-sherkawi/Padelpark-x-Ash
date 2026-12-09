// − 2 + control for how many of one drink are in the order
import styles from './QuantityStepper.module.css'

export default function QuantityStepper({ value, label, onChange }) {
  return (
    <span className={styles.stepper}>
      <button type="button" aria-label={`One less ${label}`} onClick={() => onChange(value - 1)}>−</button>
      <span className={styles.value}>{value}</span>
      <button type="button" aria-label={`One more ${label}`} onClick={() => onChange(value + 1)}>+</button>
    </span>
  )
}
