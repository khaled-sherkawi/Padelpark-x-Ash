// Small underlined text button, e.g. "Forgot password?"
import styles from './TextLink.module.css'

export default function TextLink({ children, className = '', ...props }) {
  return <button type="button" className={`${styles.textLink} ${className}`} {...props}>{children}</button>
}
