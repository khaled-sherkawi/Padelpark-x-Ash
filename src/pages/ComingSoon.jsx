import { Button } from '../components/ui.jsx'
import { GREEN, fontStyle } from '../lib/theme.js'
import { Nav, Footer } from '../components/Chrome.jsx'
import { useLocation } from 'react-router-dom'

const NAMES = { '/events': 'Events', '/court-booking': 'Court Booking', '/community': 'Community', '/profile': 'Profile', '/membership': 'Membership', '/faq': 'FAQ & policies' }

// Placeholder for screens that are designed in Figma but not part of this build yet
export default function ComingSoon() {
  const { pathname } = useLocation()
  const name = NAMES[pathname] || 'This page'
  return (
    <div className="pp-frame" style={{ width: 1440, height: 1100, background: '#f3efe6' }}>
      <Nav />
      <h1 style={{ position: 'absolute', left: 0, top: 260, width: 1440, textAlign: 'center', margin: 0, ...fontStyle('Bebas Neue|Regular', 120), color: GREEN, lineHeight: 'normal' }}>{name}</h1>
      <p style={{ position: 'absolute', left: 0, top: 420, width: 1440, textAlign: 'center', margin: 0, ...fontStyle('Poppins|Regular', 24), color: GREEN }}>Coming soon. This page is next on the build list.</p>
      <div style={{ position: 'absolute', left: 627, top: 500, width: 185, display: 'flex', justifyContent: 'center' }}><Button to="/">Back to Home</Button></div>
      <Footer top={672} />
    </div>
  )
}
