// Round icon button (receipt download, close, carousel arrows)
import styles from './IconButton.module.css'

export default function IconButton({ label, size = 46, variant = 'lime', className = '', children, ...props }) {
  return (
    <button type="button" aria-label={label} title={label} className={`${styles.iconButton} ${styles[variant]} ${className}`}
      style={{ width: size, height: size }} {...props}>
      {children}
    </button>
  )
}
