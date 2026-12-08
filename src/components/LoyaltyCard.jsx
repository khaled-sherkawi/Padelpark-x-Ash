import { useAccount, getPoints, tierFor } from '../lib/account.js'
import { GREEN, LIME, LEAF, txt } from '../lib/theme.js'

// Homepage loyalty card (Figma "card" 395:894), rebuilt in code: 531 x 330 lime card, 3.6px leaf outline,
// radius 33.6, big soft shadow, tilted 3°. Shows the member's real points and tier progress.
const BARS = [['Bronze', 30.7, 0], ['Silver', 184.5, 300], ['Gold', 338.3, 600]]

export default function LoyaltyCard({ x, y }) {
  const { session } = useAccount()
  const pts = session ? getPoints() : 0
  const tier = tierFor(pts)
  const fill = (from) => (from === 0 ? 1 : Math.max(0, Math.min(1, (pts - (from - 300)) / 300)))
  return (
    <div role="img" aria-label={session ? `${pts} loyalty points, ${tier} tier` : 'Loyalty card'}
      style={{ position: 'absolute', left: x, top: y, width: 531.4, height: 330, borderRadius: 33.6, background: LIME, boxShadow: `inset 0 0 0 3.64px ${LEAF}, 0 42px 70px rgba(0,0,0,0.4)`, transform: 'rotate(-3deg)' }}>
      <span style={{ position: 'absolute', left: 417.5, top: 40, ...txt('Poppins|SemiBold', 15.4), letterSpacing: '3px' }}>Loyalty</span>
      {!session && <span style={{ position: 'absolute', left: 30, top: 40, ...txt('Poppins|Medium', 15) }}>Log in to start earning points</span>}
      <span style={{ position: 'absolute', left: 29.7, top: 177, ...txt('Big Shoulders Display|Black', 47.5) }}>{pts}</span>
      <span style={{ position: 'absolute', left: 37 + String(pts).length * 23.5, top: 194, ...txt('Poppins|SemiBold', 18.2, '#ffffff') }}>pts</span>
      {BARS.map(([name, left, from]) => (
        <div key={name}>
          <span style={{ position: 'absolute', left, top: 262.9, width: 145.6, height: 7, borderRadius: 4.2, background: '#ffffff', overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '100%', width: `${fill(from) * 100}%`, background: GREEN, borderRadius: 4.2, transition: 'width .6s ease' }} />
          </span>
          <span style={{ position: 'absolute', left: left - 0.5, top: 275, ...txt('Poppins|Medium', 14, '#ffffff') }}>{name}</span>
        </div>
      ))}
    </div>
  )
}
