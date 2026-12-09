// Top navigation: a lime pill fixed at the top. The page you are on is shown in white.
// Below desktop width the links fold into a menu button.
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MAIN_LINKS } from '../../data/navigation.js'
import { useAuth } from '../../hooks/useAuth.js'
import { firstName } from '../../utils/names.js'
import Avatar from '../ui/Avatar.jsx'
import { MenuIcon } from '../ui/Icons.jsx'
import BrandLogos from './BrandLogos.jsx'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className={styles.navbar}>
      <div className={styles.bar}>
        <BrandLogos />
        <nav className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`} aria-label="Main">
          {MAIN_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}
              className={({ isActive }) => `${styles.link} ${isActive || (link.to === '/menu' && pathname === '/products') ? styles.active : ''}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        {user ? (
          <Link to="/profile" className={styles.account} aria-label="Your profile">
            <Avatar name={user.name} photo={user.photo} size={33} />
            <span className={styles.accountName}>{firstName(user.name)}</span>
          </Link>
        ) : (
          <Link to="/login" className={styles.account}>Log In</Link>
        )}
        <button type="button" className={styles.menuButton} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}>
          <MenuIcon open={menuOpen} />
        </button>
      </div>
    </header>
  )
}
