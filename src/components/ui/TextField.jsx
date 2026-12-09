// Labelled input with its error message underneath. tone "dark" = green field (forms on white),
// "light" = white field (forms on the green "Review us" card).
import styles from './TextField.module.css'

export default function TextField({ label, error, tone = 'dark', multiline = false, className = '', id, ...inputProps }) {
  const fieldId = id || `field-${label.replace(/\W+/g, '-').toLowerCase()}`
  const Input = multiline ? 'textarea' : 'input'
  return (
    <label className={`${styles.field} ${styles[tone]} ${className}`} htmlFor={fieldId}>
      <span className={styles.label}>{label}</span>
      <Input id={fieldId} className={`${styles.input} ${error ? styles.invalid : ''}`} aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined} {...inputProps} />
      {error !== undefined && <span id={`${fieldId}-error`} role="alert" className={styles.error}>{error}</span>}
    </label>
  )
}
