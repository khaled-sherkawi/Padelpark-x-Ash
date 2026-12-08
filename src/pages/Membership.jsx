import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import raw from '../data/membership.json'
import { Frame } from '../components/Frame.jsx'
import { fontStyle, GREEN, LIME, abs } from '../lib/theme.js'
import { Nav, Footer } from '../components/Chrome.jsx'
import { scrollToId } from '../lib/dom.js'
import { photoUrl } from '../lib/paths.js'
import Accordion from '../components/Accordion.jsx'
import Modal from '../components/Modal.jsx'
import { useCart } from '../components/cart.jsx'
import { getSession, joinPlan, TIERS } from '../lib/account.js'


// The plan cards and benefit photos are drawn by the components below, so drop their static layers
const inside = (n, [x, y, w, h]) => n.b && n.b[0] >= x && n.b[1] >= y && n.b[0] + n.b[2] <= x + w && n.b[1] + n.b[3] <= y + h
const data = { ...raw, c: raw.c.filter((n) => !inside(n, [110, 1335, 1220, 480]) && !inside(n, [110, 850, 1220, 210]) && !['348:716', '348:717'].includes(n.i)) }

// FAQ questions are from the design; the answers are written from the plan details on this page
const FAQ = [
  { y: 2360, q: 'What’s included in the membership?', a: 'Every plan includes community access, member-only invitations and Ash Lounge offers. Player adds priority court booking, 15% off courts, a free monthly Ash drink and tournament access. Elite adds premium booking, 2 guest passes a month, VIP events and a welcome kit.' },
  { y: 2431.1, q: 'Can I upgrade or downgrade my plan?', a: 'Yes. Switch plans anytime from your Profile under Manage Subscription. The new price starts on your next billing date.' },
  { y: 2500.5, q: 'Is there a minimum commitment?', a: 'No. Monthly plans can be cancelled anytime. Yearly plans are paid once and save up to 17%.' },
  { y: 2569.9, q: 'Can I bring a guest?', a: 'Elite members get 2 guest passes every month. On the other plans, guests are welcome at the regular court rate.' },
]

// "Why become a member?" photos (Figma 310:546, 311:547–549): the title shows on hover; click opens details
const BENEFITS = [
  { x: 120, img: '310-546', title: 'Priority Booking', text: 'Members book courts before everyone else. Player members get priority court booking and Elite members premium booking privileges, so the best evening slots are yours first.', plan: 'Player Member' },
  { x: 425, img: '311-547', title: 'Ash Lounge Benefits', text: 'Every plan includes Ash Lounge perks: 10% off for Social members, a free drink every month for Player members, and everything above for Elite members.', plan: 'Social Member' },
  { x: 730, img: '311-548', title: 'Exclusive Events', text: 'Member-only invitations to socials and tournaments all year. Player members get tournament access and Elite members VIP event invitations.', plan: 'Player Member' },
  { x: 1035, img: '311-549', title: 'Club Community', text: 'Meet players at your level, find matches and make friends on and off the court. Community access comes with every membership.', plan: 'Social Member' },
]

function BenefitCard({ b, onOpen }) {
  return (
    <button type="button" onClick={() => onOpen(b)} className="pp-benefit" aria-label={b.title}
      style={{ ...abs(b.x, 860, 285, 190), padding: 0, border: 0, borderRadius: 20, overflow: 'hidden', cursor: 'pointer', background: 'none' }}>
      <img src={photoUrl(b.img)} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <span className="pp-benefit-veil" style={{ position: 'absolute', inset: 0, background: 'rgba(1,77,60,0.35)' }} />
      <span className="pp-benefit-text" style={{ position: 'absolute', left: 0, right: 0, top: 72, textAlign: 'center' }}>
        <span style={{ display: 'block', ...fontStyle('Bebas Neue|Regular', 38.7), color: '#ffffff', lineHeight: '46px' }}>{b.title}</span>
        <span style={{ display: 'inline-block', marginTop: 4, ...fontStyle('Poppins|SemiBold', 13), color: LIME, letterSpacing: '0.5px' }}>Learn more →</span>
      </span>
    </button>
  )
}

// "Most Popular" sticker (Figma Rectangle 539 + text, rotated 9.5°)
export function MostPopular({ cx, cy }) {
  return (
    <span style={{ position: 'absolute', left: cx - 58.85, top: cy - 10.9, width: 117.7, height: 21.8, borderRadius: 16.8, background: LIME, transform: 'rotate(9.5deg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...fontStyle('Poppins|Bold', 14.5), color: GREEN, lineHeight: 1, whiteSpace: 'nowrap', zIndex: 2 }}>
      Most Popular
    </span>
  )
}

function Check({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flex: 'none', display: 'block' }}>
      <circle cx="8" cy="8" r="7.5" stroke={color} strokeWidth="1" />
      <path d="M4.6 8.3 L7 10.6 L11.6 5.6" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// One plan card, reused for all three plans (386 x 468, radius 20), every row on the same line across cards
export function PlanCard({ x, y, tier, dark, popular, onJoin }) {
  const t = TIERS[tier]
  const ink = dark ? '#ffffff' : GREEN
  const txt = (f, z, c = ink) => ({ ...fontStyle(f, z), color: c, lineHeight: 'normal', margin: 0, whiteSpace: 'nowrap' })
  return (
    <div style={{ ...abs(x, y, 386, 468), borderRadius: 20, background: dark ? GREEN : '#ffffff' }}>
      <p style={{ ...abs(21, 20, 340, 60), ...txt('Bebas Neue|Regular', 50), textTransform: 'uppercase' }}>{tier}</p>
      {popular && <MostPopular cx={259.85} cy={27.45} />}
      <p style={{ ...abs(21, 70, 340, 22), ...txt('Poppins|Medium', 14.7) }}>{t.sub}</p>
      {t.perks.map((p, i) => (
        <div key={p + i} style={{ position: 'absolute', left: 21, top: 107 + i * 33, display: 'flex', alignItems: 'center', gap: 14, height: 16 }}>
          <Check color={ink} />
          <span style={txt('Poppins|Medium', 14.7)}>{p.trim()}</span>
        </div>
      ))}
      <span style={{ ...abs(21, 280.5, 345, 1), background: dark ? 'rgba(255,255,255,0.45)' : 'rgba(1,77,60,0.45)' }} />
      <span style={{ ...abs(257, 303, 85, 21.9), borderRadius: 16.8, background: LIME, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt('Poppins|Bold', 14.5, GREEN) }}>{t.save}</span>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 329.9, height: 41.3, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <span><b style={txt('Poppins|Bold', 26.9)}>${t.month}</b><span style={txt('Poppins|Medium', 26.9)}>/month</span></span>
        <span style={{ width: 1, height: 41.3, background: ink, opacity: 0.6 }} />
        <span><b style={txt('Poppins|Bold', 26.9)}>${t.year}</b><span style={txt('Poppins|Medium', 26.9)}>/year</span></span>
      </div>
      <button type="button" onClick={() => onJoin(tier)} className="pp-hit"
        style={{ ...abs(89.5, 398, 207, 36.3), borderRadius: 18.5, border: 0, padding: 0, cursor: 'pointer', background: dark ? LIME : GREEN }}>
        <span style={txt('Poppins|Bold', 18.9, dark ? GREEN : LIME)}>Join Now</span>
      </button>
    </div>
  )
}

export default function Membership() {
  const nav = useNavigate()
  const { toast } = useCart()
  const [grow, setGrow] = useState(0)
  const [benefit, setBenefit] = useState(null)
  const toPlans = () => scrollToId('plans')
  const join = (tier) => {
    if (!getSession()) { toast('Create an account first to join the club'); return nav('/signup') }
    joinPlan(tier, 'month')
    toast(`Welcome to the club! You’re now a ${tier} ($${TIERS[tier].month}/month)`)
    return nav('/profile')
  }
  const onAction = (lk) => { if (lk === '#plans') toPlans() }
  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} />,
    faq: () => <Accordion key="faq" x={615} items={FAQ} onGrow={setGrow} />,
  }
  return (
    <Frame data={data} custom={custom} onAction={onAction} shifts={[{ y: 2626, h: grow }]}>
      {BENEFITS.map((b) => <BenefitCard key={b.img} b={b} onOpen={setBenefit} />)}
      <PlanCard x={121} y={1342} tier="Social Member" onJoin={join} />
      <PlanCard x={527} y={1342} tier="Player Member" dark popular onJoin={join} />
      <PlanCard x={933} y={1342} tier="Elite Member" onJoin={join} />
      <span id="plans" style={{ position: 'absolute', top: 1118, left: 0, width: 1, height: 1 }} />
      <span id="faq" style={{ position: 'absolute', top: 2290, left: 0, width: 1, height: 1 }} />
      <Modal open={!!benefit} w={560} h={520} label={benefit?.title} onClose={() => setBenefit(null)}>
        {benefit && (
          <div style={{ position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 20, overflow: 'hidden' }}>
            <img src={photoUrl(benefit.img)} alt="" style={{ width: 560, height: 250, objectFit: 'cover', display: 'block' }} />
            <button type="button" aria-label="Close" onClick={() => setBenefit(null)} className="pp-hit"
              style={{ position: 'absolute', right: 16, top: 16, width: 38, height: 38, borderRadius: '50%', border: 0, background: '#ffffff', cursor: 'pointer', ...fontStyle('Poppins|Bold', 18), color: GREEN }}>×</button>
            <p style={{ ...abs(34, 272, 492, 60), margin: 0, ...fontStyle('Bebas Neue|Regular', 50), color: GREEN, lineHeight: 'normal' }}>{benefit.title}</p>
            <p style={{ ...abs(34, 336, 492, 100), margin: 0, ...fontStyle('Poppins|Regular', 16), color: GREEN, lineHeight: '25px' }}>{benefit.text}</p>
            <button type="button" onClick={() => { setBenefit(null); setTimeout(toPlans, 320) }} className="pp-hit"
              style={{ ...abs(34, 446, 217, 52), borderRadius: 100, border: 0, background: LIME, cursor: 'pointer', ...fontStyle('Poppins|Bold', 16), color: GREEN }}>See the plans</button>
          </div>
        )}
      </Modal>
    </Frame>
  )
}
