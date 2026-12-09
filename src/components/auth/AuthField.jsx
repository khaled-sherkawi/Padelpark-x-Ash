// Big rounded green input of the Log In and Sign Up forms
import styles from './AuthForm.module.css'

export default function AuthField({ label, value, onChange, ...inputProps }) {
  return (
    <label className={styles.field}>
      <span className="visually-hidden">{label}</span>
      <input placeholder={label} value={value} onChange={(event) => onChange(event.target.value)} {...inputProps} />
    </label>
  )
}
