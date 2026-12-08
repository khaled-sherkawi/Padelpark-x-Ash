// Court option card on Court Booking (Figma "Group 59" / "Group 60"): white card, court photo with rounded
// corners, name, and the hourly / daily price split by a thin line. The Select button is drawn by the page.
import { photoUrl } from '../lib/paths.js'
import { GREEN, txt } from '../lib/theme.js'

export default function CourtCard({ x, y, name, photo, hour, day }) {
  const price = (amount, unit) => (
    <span style={{ whiteSpace: 'nowrap' }}>
      <span style={txt('Poppins|Bold', 26.9)}>${amount}</span>
      <span style={txt('Poppins|Medium', 26.9)}>/{unit}</span>
    </span>
  )
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 571.2, height: 468, borderRadius: 20, background: '#ffffff' }}>
      <h3 style={{ position: 'absolute', left: 31, top: 20, margin: 0, ...txt('Bebas Neue|Regular', 50) }}>{name}</h3>
      <img src={photoUrl(photo)} alt={name} draggable={false}
        style={{ position: 'absolute', left: 31, top: 90, width: 509, height: 250, borderRadius: 27, objectFit: 'cover', display: 'block' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 350, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 15 }}>
        {price(hour, 'hour')}
        <span style={{ width: 1, height: 41.3, background: GREEN }} />
        {price(day, 'day')}
      </div>
    </div>
  )
}
