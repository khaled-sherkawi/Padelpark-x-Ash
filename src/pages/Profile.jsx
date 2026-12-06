import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/profile.json'
import { Frame, Img, fontStyle } from '../Frame.jsx'
import { Nav, Footer, MAIN_NAV } from '../Chrome.jsx'
import Accordion from '../Accordion.jsx'
import { useCart } from '../cart.jsx'
import { TIERS, getPlan, savePlan, fmtDate, getBookings } from '../account.js'

const GREEN = '#014d3c'
const LIME = '#aed138'
const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
const txt = (f, z, color = GREEN) => ({ ...fontStyle(f, z), color, lineHeight: 'normal', margin: 0 })
const PERK_Y = [1184, 1213, 1246, 1276, 1309]

// Membership card (Figma Group 67 on Profile), filled from the member's current plan
function PlanCard({ plan, setPlan, toast }) {
  const t = TIERS[plan.tier]
  const [confirm, setConfirm] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const onButton = () => {
    if (plan.cancelled) {
      const p = { ...plan, cancelled: false }; savePlan(p); setPlan(p)
      return toast(`Welcome back! Your ${plan.tier} plan is active again`)
    }
    if (!confirm) {
      setConfirm(true)
      timer.current = setTimeout(() => setConfirm(false), 3500)
      return undefined
    }
    clearTimeout(timer.current); setConfirm(false)
    const p = { ...plan, cancelled: true }; savePlan(p); setPlan(p)
    return toast(`Subscription cancelled. You keep your benefits until ${fmtDate(plan.next)}`)
  }
  return (
    <>
      <div style={{ ...abs(120, 1076, 465.1, 468), background: '#ffffff', borderRadius: 20 }} />
      <p style={{ ...abs(144, 1096, 293.2, 60), ...txt('Bebas Neue|Regular', 50), textTransform: 'uppercase' }}>{plan.tier}</p>
      <p style={{ ...abs(145.2, 1146, 300, 22), ...txt('Poppins|Medium', 14.7) }}>{t.sub}</p>
      {t.perks.map((p, i) => <p key={p + i} style={{ ...abs(180.1, PERK_Y[i] + 2, 387, 22), ...txt('Poppins|Medium', 14.7), whiteSpace: 'pre' }}>{p}</p>)}
      <Img n={{ i: '372:553', rb: [153.7, 1356.5, 414.6, 1] }} ox={0} oy={0} ext="png" />
      <p style={{ ...abs(120, 1384, 465.1, 36), textAlign: 'center', ...txt('Poppins|Medium', 24) }}>{plan.cancelled ? 'Benefits active until:' : 'Next Payment Due:'}</p>
      <p style={{ ...abs(120, 1424, 465.1, 36), textAlign: 'center', ...txt('Poppins|Bold', 24) }}>{fmtDate(plan.next)}</p>
      <button type="button" onClick={onButton} className="pp-hit"
        style={{ ...abs(201.7, 1474, 301.6, 36), borderRadius: 18.5, border: 0, padding: 0, cursor: 'pointer', background: confirm ? '#b3261e' : GREEN, transition: 'background-color .25s ease' }}>
        <span style={{ ...txt('Poppins|Bold', 18.9, confirm ? '#ffffff' : LIME) }}>{plan.cancelled ? 'Renew Subscription' : confirm ? 'Tap again to cancel' : 'Cancel Subscription'}</span>
      </button>
    </>
  )
}

const small = { margin: 0, ...fontStyle('Poppins|Regular', 16), lineHeight: '25px', color: GREEN }
const row = { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(1,77,60,0.15)', padding: '8px 0' }

function payLabel(p) { return p === 'door' ? 'At the door' : 'Visa (online payment coming soon)' }

export default function Profile() {
  const { toast } = useCart()
  const [plan, setPlan] = useState(getPlan)
  const [pay, setPay] = useState(() => { try { return localStorage.getItem('pp-pay') || 'door' } catch { return 'door' } })
  const t = TIERS[plan.tier]
  const price = plan.billing === 'year' ? `$${t.year}/year` : `$${t.month}/month`
  const bookings = getBookings()
  const choosePay = (p) => { setPay(p); try { localStorage.setItem('pp-pay', p) } catch { /* storage unavailable */ } toast(`Payment method: ${payLabel(p)}`) }
  const pill = (key, label) => (
    <button type="button" onClick={() => choosePay(key)} className="pp-hit"
      style={{ border: 0, borderRadius: 100, padding: '8px 18px', marginRight: 10, cursor: 'pointer', ...fontStyle('Poppins|Bold', 14), background: pay === key ? GREEN : '#f3efe6', color: pay === key ? LIME : GREEN, transition: 'background-color .25s ease, color .25s ease' }}>{label}</button>
  )

  const SUBS = [
    { y: 1076, q: 'Billing History', a: (
      <div>
        <div style={{ ...row, borderTop: 0, ...small, fontWeight: 600 }}><span>Date</span><span>Plan</span><span>Amount</span></div>
        <div style={{ ...row, ...small }}><span>{fmtDate(plan.since)}</span><span>{plan.tier}, {plan.billing === 'year' ? 'yearly' : 'monthly'}</span><span>${plan.billing === 'year' ? t.year : t.month}</span></div>
      </div>
    ) },
    { y: 1173, q: 'Change Payment Method', a: (
      <div><p style={{ ...small, marginBottom: 10 }}>How would you like to pay for your plan and court bookings?</p>{pill('door', 'At the door')}{pill('visa', 'Visa')}</div>
    ) },
    { y: 1270, q: 'Manage Subscription', a: (
      <div>
        <p style={{ ...small, marginBottom: 10 }}>Current plan: <b>{plan.tier}</b>, {price}{plan.cancelled ? ' (cancelled)' : ''}. Switch to another plan anytime; the new price starts on your next billing date.</p>
        <Link to="/membership#plans" className="pp-hit" style={{ display: 'inline-block', borderRadius: 100, padding: '8px 18px', background: LIME, color: GREEN, ...fontStyle('Poppins|Bold', 14), textDecoration: 'none' }}>Change plan</Link>
      </div>
    ) },
    { y: 1367, q: 'More Subscription Details', a: (
      <div style={small}>
        <div style={{ ...row, borderTop: 0 }}><span>Member since</span><b>{fmtDate(plan.since)}</b></div>
        <div style={row}><span>{plan.cancelled ? 'Ends on' : 'Renews on'}</span><b>{fmtDate(plan.next)}</b></div>
        <div style={row}><span>Payment method</span><b>{payLabel(pay)}</b></div>
        <div style={row}><span>Court bookings</span><b>{bookings.length}</b></div>
      </div>
    ) },
  ]

  const onAction = (lk) => {
    if (lk.startsWith('#redeem:')) {
      const [, item, pts] = lk.split(':')
      toast(`${item} for ${pts} points: show your profile at the Ash Lounge counter to redeem it`)
    }
  }
  const custom = {
    nav: () => <Nav key="nav" {...MAIN_NAV} active="HOME" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} mark="profile" />,
    '372:541': () => <PlanCard key="plan" plan={plan} setPlan={setPlan} toast={toast} />,
    subs: () => <Accordion key="subs" x={628} items={SUBS} fill="#ffffff" />,
  }
  return <Frame data={data} custom={custom} onAction={onAction} />
}
