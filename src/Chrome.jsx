import { Link, useLocation } from 'react-router-dom'
import { asset, fontStyle } from './Frame.jsx'
import { useAccount } from './account.js'

const GREEN = '#014d3c'
const LIME = '#aed138'
const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })

// One navigation for every page. The page you are on is shown in white capitals, like "HOME" in the design.
const ITEMS = [['Home', '/'], ['Events', '/events'], ['Court Booking', '/court-booking'], ['Community', '/community'], ['Profile', '/profile'], ['Membership', '/membership'], ['Menu', '/products']]
const ACTIVE = { '/': 'Home', '/menu': 'Menu', '/products': 'Menu', '/events': 'Events', '/court-booking': 'Court Booking', '/community': 'Community', '/profile': 'Profile', '/membership': 'Membership' }

export function Avatar({ size, photo, name, ring = 0, fontSize }) {
  const initials = (name || '?').trim().split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: LIME, boxShadow: ring ? `0 0 0 ${ring}px #ffffff` : 'none' }}>
      {photo
        ? <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : <span style={{ ...fontStyle('Bebas Neue|Regular', fontSize || size * 0.5), color: GREEN, lineHeight: 1, marginTop: size * 0.04 }}>{initials}</span>}
    </span>
  )
}

// Top navigation pill (Figma "Group 80"), fixed while scrolling
export function Nav() {
  const { pathname } = useLocation()
  const active = ACTIVE[pathname]
  const { session, profile } = useAccount()
  return (
    <header style={{ ...abs(171, 25, 1098, 83), position: 'fixed', zIndex: 100 }} className="pp-nav">
      <div style={{ ...abs(0, 0, 1098, 83), background: LIME, borderRadius: 50 }} />
      <Link to="/" aria-label="Padel Park x Ash home" style={abs(59, 12, 181, 56.7)} className="pp-hit">
        <img src={asset('395:923')} alt="Padel Park" style={abs(0, 2.4, 92.4, 51.8)} />
        <img src={asset('395:924')} alt="" style={abs(103.7, 26.8, 10.2, 10.2)} />
        <img src={asset('395:925')} alt="Ash Lounge" style={abs(130.6, 0, 50.4, 56.7)} />
      </Link>
      <nav style={{ position: 'absolute', left: 295, top: 28, display: 'flex', gap: 15.8 }}>
        {ITEMS.map(([label, to]) => {
          const on = label === active
          return (
            <Link key={label} to={to} className="pp-navlink" aria-current={on ? 'page' : undefined}
              style={{ ...fontStyle('Poppins|Bold', 15), lineHeight: 'normal', whiteSpace: 'pre', color: on ? '#ffffff' : GREEN, textTransform: on ? 'uppercase' : 'none' }}>
              {label}
            </Link>
          )
        })}
      </nav>
      {session ? (
        <Link to="/profile" aria-label="Your profile" className="pp-hit pp-btn pp-signup"
          style={{ ...abs(915, 18, 134, 45), borderRadius: 50, display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px 0 6px', boxSizing: 'border-box' }}>
          <Avatar size={33} photo={profile.photo} name={session.name} />
          <span style={{ ...fontStyle('Poppins|Bold', session.name.split(' ')[0].length > 8 ? 13 : 15), color: LIME, lineHeight: 'normal', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{session.name.split(' ')[0]}</span>
        </Link>
      ) : (
        <Link to="/signup" className="pp-hit pp-btn pp-signup" style={{ ...abs(915, 18, 134, 45), borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ ...fontStyle('Poppins|Bold', 18), color: LIME, lineHeight: 'normal' }}>Sign Up</span>
        </Link>
      )}
    </header>
  )
}

const COLS = [
  { x: 955, title: 'PLAY', links: [['Book a Court', '/court-booking'], ['Find a Match', '/community'], ['Events', '/events'], ['Membership', '/membership'], ['Rewards', '/profile']] },
  { x: 1113, title: 'ASH', links: [['Menu', '/products'], ['Pre-order', '/products'], ['Shisha lounge', '/products#shisha'], ['Popular cups', '/#menu']] },
  { x: 1271, title: 'PARK', links: [['About us', '/#about'], ['Gallery', '/#gallery'], ['FAQ & policies', '/membership#faq'], ['Contact', '/#contact'], ['Partner with us', '/#connect']] },
]

// The same footer on every page (Figma "Frame 19"), 1440 x 428; the outlined wordmark sits flush on the bottom edge
export function Footer({ top }) {
  return (
    <footer style={{ ...abs(0, top, 1440, 428), background: GREEN, overflow: 'hidden' }}>
      <img src={`${import.meta.env.BASE_URL}assets/footer-mark.png`} alt="padel park × ash" style={{ position: 'absolute', left: 0, bottom: 0, width: 930, height: 166, display: 'block' }} />
      {COLS.map((col) => (
        <div key={col.title}>
          <span style={{ ...abs(col.x, 88.5, 7, 7), borderRadius: '50%', background: '#83be42' }} />
          <span style={{ position: 'absolute', left: col.x + 15, top: 83, ...fontStyle('Poppins|SemiBold', 12), letterSpacing: '1.92px', color: '#83be42', lineHeight: 'normal' }}>{col.title}</span>
          {col.links.map(([label, to], i) => (
            <Link key={label} to={to} className="pp-footlink"
              style={{ position: 'absolute', left: col.x, top: 113 + i * 35, ...fontStyle('Poppins|Medium', 15), color: 'rgba(255,255,255,0.88)', lineHeight: 'normal', whiteSpace: 'pre' }}>{label}</Link>
          ))}
        </div>
      ))}
      <a href="https://instagram.com/padelpark_lb" target="_blank" rel="noreferrer" aria-label="Instagram" className="pp-hit" style={abs(1241, 310, 35, 35)}>
        <span style={{ ...abs(0, 0, 35, 35), borderRadius: '50%', background: '#83be42' }} />
        <img src={asset('395:803', 'svg')} alt="" style={abs(3.4, 7.1, 29.2, 20.9)} />
        <img src={asset('395:804', 'svg')} alt="" style={abs(7, 6.6, 22, 21.9)} />
      </a>
      <a href="tel:+96181717474" aria-label="Call us" className="pp-hit" style={abs(1291, 310, 35, 35)}>
        <span style={{ ...abs(0, 0, 35, 35), borderRadius: '50%', background: '#83be42' }} />
        <img src={asset('395:808', 'svg')} alt="" style={abs(3.4, 7.1, 29.2, 20.9)} />
        <img src={asset('395:811')} alt="" style={abs(11.5, 10.1, 15, 14.9)} />
      </a>
      <a href="mailto:Padelpark.lb@outlook.com" aria-label="Email us" className="pp-hit" style={abs(1341, 310, 35, 35)}>
        <span style={{ ...abs(0, 0, 35, 35), borderRadius: '50%', background: '#83be42' }} />
        <img src={asset('395:810', 'svg')} alt="" style={abs(3.4, 7.1, 29.2, 20.9)} />
        <img src={asset('395:812')} alt="" style={abs(9, 10.6, 18, 12.9)} />
      </a>
      <Link to="/" aria-label="Home" className="pp-hit" style={abs(120, 109, 396, 124.1)}>
        <img src={asset('395:814')} alt="Padel Park" style={abs(0, 5.3, 202.2, 113.4)} />
        <span style={{ position: 'absolute', left: 232.3, top: 26.6, ...fontStyle('Poppins|Light', 40), color: '#a8d5bf', lineHeight: 'normal' }}>×</span>
        <img src={asset('395:816')} alt="Ash Lounge" style={abs(285.7, 0, 110.3, 124.1)} />
      </Link>
    </footer>
  )
}

// kept so older imports keep working
export const MAIN_NAV = {}
export const AUTH_NAV = {}
