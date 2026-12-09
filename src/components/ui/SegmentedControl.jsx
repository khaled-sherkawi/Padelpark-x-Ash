// Two-or-more option switch in a white pill ("On the court" / "At Ash Lounge")
import styles from './SegmentedControl.module.css'

export default function SegmentedControl({ label, options, value, onChange, size = 'regular', className = '' }) {
  return (
    <div role="tablist" aria-label={label} className={`${styles.control} ${styles[size]} ${className}`}>
      {options.map((option) => (
        <button key={option.value} type="button" role="tab" aria-selected={value === option.value}
          className={styles.option} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  )
}
