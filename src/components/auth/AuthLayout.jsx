// Shared frame of the Log In and Sign Up pages: title, the form, "or", social sign-in, and the switch link
import { Link } from 'react-router-dom'
import { useToast } from '../../hooks/useToast.js'
import { imageUrl } from '../../utils/images.js'
import PageLayout from '../layout/PageLayout.jsx'
import styles from './AuthLayout.module.css'

function SocialButton({ icon, label, iconClass }) {
  const showToast = useToast()
  return (
    <button type="button" className={styles.social} onClick={() => showToast(`${label.replace('Continue with ', '')} sign-in is not connected yet`)}>
      <img className={iconClass} src={imageUrl(icon)} alt="" />
      {label}
    </button>
  )
}

export default function AuthLayout({ mode, title, subtitle, children, switchText, switchLabel, switchTo }) {
  return (
    <PageLayout className={`${styles.page} ${styles[mode]}`}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{subtitle}</p>
      {children}
      <div className={styles.or}><span>or</span></div>
      <div className={styles.socials}>
        <SocialButton icon="icons/google.png" label="Continue with Google" />
        <SocialButton icon="icons/apple.png" label="Continue with Apple" iconClass={styles.apple} />
      </div>
      <p className={styles.switch}>{switchText} <Link to={switchTo}>{switchLabel}</Link></p>
    </PageLayout>
  )
}
