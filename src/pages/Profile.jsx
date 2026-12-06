import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import data from '../data/profile.json'
import { Frame, Img, fontStyle } from '../Frame.jsx'
import { Nav, Footer, Avatar } from '../Chrome.jsx'
import Accordion from '../Accordion.jsx'
import StampCard from '../StampCard.jsx'
import { useCart } from '../cart.jsx'
import { TIERS, getPlan, savePlan, fmtDate, getBookings, getStamps, useAccount, updateProfile, changePassword, signOut } from '../account.js'

const GREEN = '#014d3c'
const LIME = '#aed138'
const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
const txt = (f, z, color = GREEN) => ({ ...fontStyle(f, z), color, lineHeight: 'normal', margin: 0 })
const PERK_Y = [1184, 1213, 1246, 1276, 1309]
const HEADER_Y = 140
const HEADER_H = 580 // account section added above "Loyalty Points"; the rest of the page moves down by this
const ROWS_END = 1452 // subscription rows end here; an open row pushes what follows

const field = { width: '100%', height: 45, borderRadius: 10, border: 0, background: GREEN, padding: '0 16px', boxSizing: 'border-box', ...fontStyle('Poppins|Regular', 17), color: '#ffffff', outline: 'none' }
const label = { display: 'block', ...txt('Poppins|Bold', 15) }
const pillBtn = (bg, fg, border) => ({ height: 45, padding: '0 24px', borderRadius: 100, border: border ? `1.5px solid ${GREEN}` : 0, background: bg, cursor: 'pointer', ...txt('Poppins|Bold', 16, fg), whiteSpace: 'nowrap' })

// Account section (added on top of the design, in its style): photo, name, phone, email, password, log out, stamps
function AccountHeader({ toast }) {
  const nav = useNavigate()
  const { session, profile } = useAccount()
  const [f, setF] = useState({ name: profile.name || '', phone: profile.phone || '' })
  const [pw, setPw] = useState({ cur: '', next: '', confirm: '' })
  const file = useRef()
  useEffect(() => { setF({ name: profile.name || '', phone: profile.phone || '' }) }, [profile.name, profile.phone])
  const stamps = getStamps()
  const y0 = HEADER_Y + 20

  const onPhoto = (e) => {
    const img = e.target.files && e.target.files[0]; if (!img) return
    if (!img.type.startsWith('image/')) return toast('Please choose an image file')
    const reader = new FileReader()
    reader.onload = () => {
      // shrink to 256px so it fits in browser storage
      const im = new Image()
      im.onload = () => {
        const c = document.createElement('canvas'); const k = 256 / Math.max(im.width, im.height)
        c.width = Math.round(im.width * Math.min(1, k)); c.height = Math.round(im.height * Math.min(1, k))
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
        updateProfile({ photo: c.toDataURL('image/jpeg', 0.85) }); toast('Profile photo updated')
      }
      im.src = reader.result
    }
    reader.readAsDataURL(img)
  }
  const saveDetails = (e) => {
    e.preventDefault()
    if (!f.name.trim()) return toast('Please enter your name')
    if (f.phone && !/^\+?[\d\s-]{7,16}$/.test(f.phone)) return toast('Please enter a valid phone number')
    updateProfile({ name: f.name.trim(), phone: f.phone.trim() }); return toast('Your details are saved')
  }
  const savePw = (e) => {
    e.preventDefault()
    if (pw.next !== pw.confirm) return toast('New passwords do not match')
    const err = changePassword(pw.cur, pw.next); if (err) return toast(err)
    setPw({ cur: '', next: '', confirm: '' }); return toast('Password changed')
  }
  const logout = () => { signOut(); toast('You’re logged out. See you on the court!'); nav('/') }

  return (
    <>
      <div style={{ ...abs(120, y0, 1200, 540), borderRadius: 20, background: '#ffffff' }} />
      {session ? (
        <>
          <button type="button" onClick={() => file.current.click()} aria-label="Change profile photo" className="pp-hit pp-avatar-btn"
            style={{ ...abs(150, y0 + 30, 110, 110), padding: 0, border: 0, borderRadius: '50%', background: 'none', cursor: 'pointer' }}>
            <Avatar size={110} photo={profile.photo} name={session.name} ring={0} />
            <span className="pp-avatar-edit" style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(1,77,60,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt('Poppins|Bold', 13, '#ffffff') }}>Change photo</span>
          </button>
          <input ref={file} type="file" accept="image/*" onChange={onPhoto} style={{ display: 'none' }} />
          <p style={{ ...abs(285, y0 + 38, 600, 60), ...txt('Bebas Neue|Regular', 50), textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{session.name}</p>
          <p style={{ ...abs(285, y0 + 98, 600, 26), ...txt('Poppins|Medium', 17, 'rgba(1,77,60,0.75)') }}>{session.email}{profile.phone ? ` · ${profile.phone}` : ''}</p>
          <button type="button" onClick={logout} className="pp-hit" style={{ position: 'absolute', left: 1172, top: y0 + 30, ...pillBtn('#ffffff', GREEN, true), width: 118, padding: 0 }}>Log out</button>

          <form onSubmit={saveDetails} noValidate style={{ ...abs(150, y0 + 165, 540, 170) }}>
            <p style={{ ...txt('Poppins|Bold', 20), marginBottom: 10 }}>Personal details</p>
            <div style={{ display: 'flex', gap: 16 }}>
              <label style={{ ...label, flex: 1 }}>Full name<input className="pp-input pp-field2" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" style={{ ...field, marginTop: 6 }} /></label>
              <label style={{ ...label, flex: 1 }}>Phone number<input className="pp-input pp-field2" type="tel" placeholder="+961 ..." value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" style={{ ...field, marginTop: 6 }} /></label>
            </div>
            <button type="submit" className="pp-hit" style={{ ...pillBtn(LIME, GREEN), marginTop: 12 }}>Save details</button>
          </form>

          <form onSubmit={savePw} noValidate style={{ ...abs(150, y0 + 365, 540, 150) }}>
            <p style={{ ...txt('Poppins|Bold', 20), marginBottom: 10 }}>Change password</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <input aria-label="Current password" className="pp-input pp-field2" type="password" placeholder="Current" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} autoComplete="current-password" style={field} />
              <input aria-label="New password" className="pp-input pp-field2" type="password" placeholder="New" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} autoComplete="new-password" style={field} />
              <input aria-label="Confirm new password" className="pp-input pp-field2" type="password" placeholder="Confirm" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} autoComplete="new-password" style={field} />
            </div>
            <button type="submit" className="pp-hit" style={{ ...pillBtn(GREEN, LIME), marginTop: 12 }}>Update password</button>
          </form>
        </>
      ) : (
        <>
          <p style={{ ...abs(150, y0 + 40, 560, 60), ...txt('Bebas Neue|Regular', 50) }}>Your profile</p>
          <p style={{ ...abs(150, y0 + 104, 520, 80), ...txt('Poppins|Medium', 18, 'rgba(1,77,60,0.8)'), lineHeight: '28px' }}>Log in to see your details, collect stamps, track your bookings and manage your membership.</p>
          <Link to="/login" className="pp-hit" style={{ position: 'absolute', left: 150, top: y0 + 210, ...pillBtn(LIME, GREEN), display: 'flex', alignItems: 'center', textDecoration: 'none' }}>Log in</Link>
          <Link to="/signup" className="pp-hit" style={{ position: 'absolute', left: 270, top: y0 + 210, ...pillBtn('#ffffff', GREEN, true), display: 'flex', alignItems: 'center', textDecoration: 'none' }}>Create an account</Link>
        </>
      )}
      {/* stamps (Figma "Sip. Stamp. Repeat" design), 1 stamp per booked court, 8 = a free drink */}
      <StampCard x={762} y={y0 + 90} stamps={stamps} scale={0.78} />
      <p style={{ ...abs(762, y0 + 450, 540, 60), ...txt('Poppins|SemiBold', 18), lineHeight: '26px' }}>
        {stamps}/8 stamps · Collect 8 stamps & enjoy your next sip for <span style={{ color: '#83be42' }}>FREE!</span>
      </p>
    </>
  )
}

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
    if (!confirm) { setConfirm(true); timer.current = setTimeout(() => setConfirm(false), 3500); return undefined }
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
const row = { display: 'flex', justifyContent: 'space-between', gap: 12, borderTop: '1px solid rgba(1,77,60,0.15)', padding: '8px 0' }
const payLabel = (p) => (p === 'door' ? 'At the door' : 'Visa')

export default function Profile() {
  const { toast } = useCart()
  const { hash } = useLocation()
  const [plan, setPlan] = useState(getPlan)
  const [grow, setGrow] = useState(0)
  const [pay, setPay] = useState(() => { try { return localStorage.getItem('pp-pay') || 'door' } catch { return 'door' } })
  const t = TIERS[plan.tier]
  const price = plan.billing === 'year' ? `$${t.year}/year` : `$${t.month}/month`
  const bookings = getBookings()
  const choosePay = (p) => { setPay(p); try { localStorage.setItem('pp-pay', p) } catch { /* storage unavailable */ } toast(`Payment method: ${payLabel(p)}`) }
  const pill = (key, text) => (
    <button type="button" onClick={() => choosePay(key)} className="pp-hit"
      style={{ border: 0, borderRadius: 100, padding: '8px 18px', marginRight: 10, cursor: 'pointer', ...fontStyle('Poppins|Bold', 14), background: pay === key ? GREEN : '#f3efe6', color: pay === key ? LIME : GREEN, transition: 'background-color .25s ease, color .25s ease' }}>{text}</button>
  )

  // the four rows from the design, plus "Booking History" in the same style (rows 80px apart so five fit)
  const SUBS = [
    { y: 1076, q: 'Booking History', a: bookings.length ? (
      <div>
        {bookings.map((b) => (
          <div key={b.at} style={{ ...row, ...small }}>
            <span style={{ flex: 2 }}><b>{b.court}</b><br />{b.dateLabel} · {b.time} · {b.duration}</span>
            <span style={{ flex: 1 }}>{b.players} player{b.players > 1 ? 's' : ''}<br />{b.pay === 'visa' ? `Visa •••• ${b.last4}` : 'At the door'}</span>
            <b style={{ alignSelf: 'center' }}>${b.total}</b>
          </div>
        ))}
      </div>
    ) : (
      <div><p style={{ ...small, marginBottom: 10 }}>No court bookings yet.</p>
        <Link to="/court-booking" className="pp-hit" style={{ display: 'inline-block', borderRadius: 100, padding: '8px 18px', background: LIME, color: GREEN, ...fontStyle('Poppins|Bold', 14), textDecoration: 'none' }}>Book a court</Link></div>
    ) },
    { y: 1156, q: 'Billing History', a: (
      <div>
        <div style={{ ...row, borderTop: 0, ...small, fontWeight: 600 }}><span>Date</span><span>Plan</span><span>Amount</span></div>
        <div style={{ ...row, ...small }}><span>{fmtDate(plan.since)}</span><span>{plan.tier}, {plan.billing === 'year' ? 'yearly' : 'monthly'}</span><span>${plan.billing === 'year' ? t.year : t.month}</span></div>
      </div>
    ) },
    { y: 1236, q: 'Change Payment Method', a: (
      <div><p style={{ ...small, marginBottom: 10 }}>How would you like to pay for your plan and court bookings?</p>{pill('door', 'At the door')}{pill('visa', 'Visa')}</div>
    ) },
    { y: 1316, q: 'Manage Subscription', a: (
      <div>
        <p style={{ ...small, marginBottom: 10 }}>Current plan: <b>{plan.tier}</b>, {price}{plan.cancelled ? ' (cancelled)' : ''}. Switch to another plan anytime; the new price starts on your next billing date.</p>
        <Link to="/membership#plans" className="pp-hit" style={{ display: 'inline-block', borderRadius: 100, padding: '8px 18px', background: LIME, color: GREEN, ...fontStyle('Poppins|Bold', 14), textDecoration: 'none' }}>Change plan</Link>
      </div>
    ) },
    { y: 1396, q: 'More Subscription Details', a: (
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
    nav: () => <Nav key="nav" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} />,
    '372:541': () => <PlanCard key="plan" plan={plan} setPlan={setPlan} toast={toast} />,
    subs: () => <Accordion key="subs" x={628} items={SUBS} fill="#ffffff" onGrow={setGrow} initial={hash === '#bookings' ? 0 : -1} />,
  }
  useEffect(() => { if (hash === '#bookings') setTimeout(() => document.getElementById('bookings')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400) }, [hash])
  return (
    <Frame data={data} custom={custom} onAction={onAction} shifts={[{ y: HEADER_Y, h: HEADER_H }, { y: ROWS_END, h: grow }]}>
      <AccountHeader toast={toast} />
      {/* extends the dark subscriptions background when a row opens */}
      <div style={{ ...abs(0, 1657 + HEADER_H, 1440, grow), background: '#25624c', transition: 'height .35s ease' }} />
      <span id="bookings" style={{ position: 'absolute', top: 1076 + HEADER_H, left: 0, width: 1, height: 1 }} />
    </Frame>
  )
}
