import { Link } from 'react-router-dom'
import { asset, fontStyle } from './Frame.jsx'

const ROUTES = { home: '/', events: '/events', 'court booking': '/court-booking', community: '/community', profile: '/profile', membership: '/membership', menu: '/products' }
const routeFor = (label) => ROUTES[label.toLowerCase()] || '/'

const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })

// Top navigation pill (Figma "Group 80")
export function Nav({ items, x, active, size = 15, variant = 'main', button = 'Sign Up', buttonTo = '/signup' }) {
  return (
    <header style={{ ...abs(171, 25, 1098, 83), position: 'fixed', zIndex: 100 }} className="pp-nav">
      <div style={{ ...abs(0, 0, 1098, 83), background: '#aed138', borderRadius: 50 }} />
      <Link to="/" aria-label="Padel Park x Ash home" style={abs(59, 12, 181, 56.7)} className="pp-hit">
        <img src={asset('395:923')} alt="Padel Park" style={abs(0, 2.4, 92.4, 51.8)} />
        {variant === 'main'
          ? <img src={asset('395:924')} alt="" style={abs(103.7, 26.8, 10.2, 10.2)} />
          : <span style={{ position: 'absolute', left: 103.4, top: 18.7, ...fontStyle('Poppins|Light', 18.28), color: '#014d3c', textDecoration: 'underline', lineHeight: 'normal' }}>×</span>}
        <img src={asset('395:925')} alt="Ash Lounge" style={abs(130.6, 0, 50.4, 56.7)} />
      </Link>
      <nav>
        {items.map((label, i) => (
          <Link key={label} to={routeFor(label)} className="pp-navlink"
            style={{ position: 'absolute', left: x[i] - 171, top: 28, ...fontStyle('Poppins|Bold', size), lineHeight: 'normal', whiteSpace: 'pre', color: label === active ? '#ffffff' : '#014d3c' }}>
            {label}
          </Link>
        ))}
      </nav>
      <Link to={buttonTo} className="pp-hit pp-btn pp-signup" style={{ ...abs(915, 18, 134, 45), borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ ...fontStyle('Poppins|Bold', 18), color: '#aed138', lineHeight: 'normal' }}>{button}</span>
      </Link>
    </header>
  )
}

export const MAIN_NAV = { items: ['HOME', 'Events', 'Court Booking', 'Community', 'Profile', 'Membership', 'Menu'], x: [466, 526.8, 594.7, 720.5, 829.4, 894.2, 1008.1] }
export const AUTH_NAV = { items: ['Home', 'Events', 'Court Booking', 'Community', 'Profile', 'Menu'], x: [466, 527.85, 595.69, 721.54, 831.39, 896.23], size: 15.01, variant: 'auth' }

const COLS = [
  { x: 955, title: 'PLAY', tw: 35, links: [['Book a Court', '/court-booking'], ['Find a Match', '/community'], ['Events', '/events'], ['Membership', '/membership'], ['Rewards', '/membership']] },
  { x: 1113, title: 'ASH', tw: 29, links: [['Menu', '/products'], ['Pre-order', '/products'], ['Shisha lounge', '/products#shisha'], ['Popular cups', '/products']] },
  { x: 1271, title: 'PARK', tw: 38, links: [['About us', '/#about'], ['Gallery', '/#gallery'], ['FAQ & policies', '/faq'], ['Contact', '/#contact'], ['Partner with us', '/#contact']] },
]

// Footer (Figma "Frame 19" / "Frame 35"), 1440 x 428
export function Footer({ top, underline = false, mark }) {
  const td = underline ? 'underline' : 'none'
  return (
    <footer style={{ ...abs(0, top, 1440, 428), background: '#014d3c', overflow: 'hidden' }}>
      {mark
        ? <img src={`${import.meta.env.BASE_URL}assets/footer-mark-${mark}.png`} alt="padel park × ash" style={{ position: 'absolute', left: 0, top: 262, width: 930, display: 'block' }} />
        : <img src={asset('395:780')} alt="padel park × ash" style={abs(0, 279.1, 908.3, 137.9)} />}
      {COLS.map((col) => (
        <div key={col.title}>
          <span style={{ ...abs(col.x, 88.5, 7, 7), borderRadius: '50%', background: '#83be42' }} />
          <span style={{ position: 'absolute', left: col.x + 15, top: 83, ...fontStyle('Poppins|SemiBold', 12), letterSpacing: '1.92px', color: '#83be42', lineHeight: 'normal', textDecoration: td }}>{col.title}</span>
          {col.links.map(([label, to], i) => (
            <Link key={label} to={to} className="pp-footlink"
              style={{ position: 'absolute', left: col.x, top: 113 + i * 35, ...fontStyle('Poppins|Medium', 15), color: 'rgba(255,255,255,0.88)', lineHeight: 'normal', whiteSpace: 'pre', textDecoration: td }}>{label}</Link>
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
