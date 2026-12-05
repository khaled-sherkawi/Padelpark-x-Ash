import { Link, useLocation } from 'react-router-dom'
import { fontStyle } from '../Frame.jsx'
import { Nav, Footer, MAIN_NAV } from '../Chrome.jsx'

const NAMES = { '/events': 'Events', '/court-booking': 'Court Booking', '/community': 'Community', '/profile': 'Profile', '/membership': 'Membership', '/faq': 'FAQ & policies' }

// Placeholder for screens that are designed in Figma but not part of this build yet
export default function ComingSoon() {
  const { pathname } = useLocation()
  const name = NAMES[pathname] || 'This page'
  return (
    <div className="pp-frame" style={{ width: 1440, height: 1100, background: '#f3efe6' }}>
      <Nav {...MAIN_NAV} active={MAIN_NAV.items.find((i) => i.toLowerCase() === name.toLowerCase())} />
      <h1 style={{ position: 'absolute', left: 0, top: 260, width: 1440, textAlign: 'center', margin: 0, ...fontStyle('Bebas Neue|Regular', 120), color: '#014d3c', lineHeight: 'normal' }}>{name}</h1>
      <p style={{ position: 'absolute', left: 0, top: 420, width: 1440, textAlign: 'center', margin: 0, ...fontStyle('Poppins|Regular', 24), color: '#014d3c' }}>Coming soon. This page is next on the build list.</p>
      <Link to="/" className="pp-hit pp-btn" style={{ position: 'absolute', left: 627, top: 500, width: 185, height: 52, borderRadius: 100, background: '#aed138', display: 'flex', alignItems: 'center', justifyContent: 'center', ...fontStyle('Poppins|Bold', 16), color: '#014d3c', textDecoration: 'none' }}>Back to Home</Link>
      <Footer top={672} />
    </div>
  )
}
