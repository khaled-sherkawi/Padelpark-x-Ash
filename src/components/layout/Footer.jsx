// The same footer on every page: logos, three link columns, contact buttons and the outlined wordmark
import { Link } from 'react-router-dom'
import { CONTACT, FOOTER_COLUMNS } from '../../data/navigation.js'
import { imageUrl } from '../../utils/images.js'
import BrandLogos from './BrandLogos.jsx'
import styles from './Footer.module.css'

const SOCIAL = [
  { label: 'Instagram', href: CONTACT.instagram, icon: 'icons/instagram.svg', external: true },
  { label: 'Call us', href: CONTACT.phoneLink, icon: 'icons/phone.png' },
  { label: 'Email us', href: `mailto:${CONTACT.email}`, icon: 'icons/email.png' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <BrandLogos size="large" />
        <div className={styles.columns}>
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className={styles.column}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}><Link to={link.to} className={styles.link}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.social}>
          {SOCIAL.map((item) => (
            <a key={item.label} href={item.href} aria-label={item.label} className={styles.socialButton}
              {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <img className={styles.ring} src={imageUrl('icons/social-ring.svg')} alt="" />
              <img className={styles.icon} src={imageUrl(item.icon)} alt="" />
            </a>
          ))}
        </div>
      </div>
      <img className={styles.wordmark} src={imageUrl('brand/footer-wordmark.png')} alt="" />
      {/* smaller screens: the same outlined wordmark as live text, so the letters show whole */}
      <p className={styles.wordmarkText} aria-hidden="true">PADEL PARK × ASH</p>
    </footer>
  )
}
