import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import data from '../data/profile.json'
import { Frame, Img } from '../components/Frame.jsx'
import { fontStyle, GREEN, LIME, LEAF, abs, txt } from '../lib/theme.js'
import { asset } from '../lib/paths.js'
import { Avatar, Button, IconButton, RewardCard, DownloadIcon, TextLink } from '../components/ui.jsx'
import { scrollToId } from '../lib/dom.js'
import { downloadReceipt } from '../lib/receipt.js'
import { bookingSummary } from '../lib/booking.js'
import { Nav, Footer } from '../components/Chrome.jsx'
import Accordion from '../components/Accordion.jsx'
import StampCard from '../components/StampCard.jsx'
import { useCart } from '../components/cart.jsx'
import { TIERS, getPlan, savePlan, fmtDate, getBookings, getStamps, getPoints, redeem, FREE_DAY_AT, forgotPassword, useAccount, updateProfile, changePassword, signOut } from '../lib/account.js'
import { writeJSON, readJSON } from '../lib/storage.js'

const PERK_Y = [1184, 1213, 1246, 1276, 1309]
const HEADER_Y = 140
const HEADER_H = 580 // account section added above "Loyalty Points"; the rest of the page moves down by this
const ROWS_END = 1452 // subscription rows end here; an open row pushes what follows

const field = { width: '100%', height: 45, borderRadius: 10, border: 0, background: GREEN, padding: '0 16px', boxSizing: 'border-box', ...fontStyle('Poppins|Regular', 17), color: '#ffffff', outline: 'none' }
const label = { display: 'block', ...txt('Poppins|Bold', 15) }
const outline = { background: '#ffffff', color: GREEN, boxShadow: `inset 0 0 0 1.5px ${GREEN}` }

// Account section (added on top of the design, in its style): photo, name, phone, email, password, log out, stamps
function AccountHeader({ toast }) {
  const nav = useNavigate()
  const { session, profile } = useAccount()
  const [f, setF] = useState({ name: profile.name || '', phone: profile.phone || '' })
  const [pw, setPw] = useState({ cur: '', next: '', confirm: '' })
  const [editing, setEditing] = useState(false)
  const [pwOpen, setPwOpen] = useState(false)
  const file = useRef()
  useEffect(() => { setF({ name: profile.name || '', phone: profile.phone || '' }) }, [profile.name, profile.phone])
  const stamps = session ? getStamps() : 0
  const cancelEdit = () => { setF({ name: profile.name || '', phone: profile.phone || '' }); setEditing(false) }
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
    updateProfile({ name: f.name.trim(), phone: f.phone.trim() }); setEditing(false); return toast('Your details are saved')
  }
  const savePw = (e) => {
    e.preventDefault()
    if (pw.next !== pw.confirm) return toast('New passwords do not match')
    const err = changePassword(pw.cur, pw.next); if (err) return toast(err)
    setPw({ cur: '', next: '', confirm: '' }); setPwOpen(false); return toast('Password changed')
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
          <div style={{ position: 'absolute', left: 1172, top: y0 + 30 }}><Button size="sm" style={{ ...outline, width: 118 }} onClick={logout}>Log out</Button></div>

          <form onSubmit={saveDetails} noValidate style={{ ...abs(150, y0 + 160, 560, 190) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
              <p style={txt('Poppins|Bold', 20)}>Personal details</p>
              {!editing && <Button size="sm" variant="green" onClick={() => setEditing(true)} aria-label="Edit personal details">Edit</Button>}
            </div>
            {editing ? (
              <>
                <div style={{ display: 'flex', gap: 16 }}>
                  <label style={{ ...label, flex: 1 }}>Full name<input className="pp-input pp-field2" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" autoFocus style={{ ...field, marginTop: 6 }} /></label>
                  <label style={{ ...label, flex: 1 }}>Phone number<input className="pp-input pp-field2" type="tel" placeholder="+961 ..." value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" style={{ ...field, marginTop: 6 }} /></label>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                  <Button size="sm" type="submit">Save details</Button>
                  <Button size="sm" style={outline} onClick={cancelEdit}>Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 16px' }}>
                {[['Full name', profile.name || session.name], ['Phone number', profile.phone || 'Not added yet'], ['Email', session.email]].map(([k, v]) => (
                  <div key={k} style={{ minWidth: 0, gridColumn: k === 'Email' ? '1 / -1' : undefined }}><p style={label}>{k}</p><p style={{ ...txt('Poppins|Medium', 16, 'rgba(1,77,60,0.8)'), marginTop: 6, overflowWrap: 'anywhere' }}>{v}</p></div>
                ))}
              </div>
            )}
          </form>

          <form onSubmit={savePw} noValidate style={{ ...abs(150, y0 + 375, 580, 150), display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <p style={{ ...txt('Poppins|Bold', 20), marginBottom: 10 }}>Password</p>
            {pwOpen ? (
              <>
                <div style={{ display: 'flex', gap: 12 }}>
                  <input aria-label="Current password" className="pp-input pp-field2" type="password" placeholder="Current" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} autoComplete="current-password" autoFocus style={field} />
                  <input aria-label="New password" className="pp-input pp-field2" type="password" placeholder="New" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} autoComplete="new-password" style={field} />
                  <input aria-label="Confirm new password" className="pp-input pp-field2" type="password" placeholder="Confirm" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} autoComplete="new-password" style={field} />
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                  <Button size="sm" variant="green" type="submit">Save new password</Button>
                  <Button size="sm" style={outline} onClick={() => { setPwOpen(false); setPw({ cur: '', next: '', confirm: '' }) }}>Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <input aria-label="Password (hidden)" className="pp-input pp-field2" type="password" value="password" readOnly tabIndex={-1} style={{ ...field, width: 300, cursor: 'default', letterSpacing: 2 }} />
                <Button size="sm" variant="green" onClick={() => setPwOpen(true)}>Update password</Button>
              </div>
            )}
            {!pwOpen && <TextLink size={14} onClick={() => toast(forgotPassword(session.email))} style={{ marginTop: 10 }}>Forgot password?</TextLink>}
          </form>
        </>
      ) : (
        <>
          <p style={{ ...abs(150, y0 + 40, 560, 60), ...txt('Bebas Neue|Regular', 50) }}>Your profile</p>
          <p style={{ ...abs(150, y0 + 104, 520, 80), ...txt('Poppins|Medium', 18, 'rgba(1,77,60,0.8)'), lineHeight: '28px' }}>Log in to see your details, collect stamps, track your bookings and manage your membership.</p>
          <div style={{ position: 'absolute', left: 150, top: y0 + 210, display: 'flex', gap: 14 }}>
            <Button to="/login">Log in</Button>
            <Button to="/signup" style={outline}>Create an account</Button>
          </div>
        </>
      )}
      {/* stamps (Figma "Sip. Stamp. Repeat" design), 1 stamp per booked court, 8 = a free drink */}
      <StampCard x={762} y={y0 + 90} stamps={stamps} scale={0.78} />
      <p style={{ ...abs(762, y0 + 450, 540, 60), ...txt('Poppins|SemiBold', 18), lineHeight: '26px' }}>
        {session ? `${stamps}/8 stamps · ` : 'Each court booking earns a stamp. '}Collect 8 stamps & enjoy your next sip for <span style={{ color: LEAF }}>FREE!</span>
      </p>
    </>
  )
}

// Membership card (Figma Group 67 on Profile), filled from the member's current plan
function PlanCard({ plan, setPlan, toast, session }) {
  const [confirm, setConfirm] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  if (!plan) {
    return (
      <>
        <div style={{ ...abs(120, 1076, 465.1, 468), background: '#ffffff', borderRadius: 20 }} />
        <p style={{ ...abs(144, 1096, 420, 60), ...txt('Bebas Neue|Regular', 50) }}>No membership yet</p>
        <p style={{ ...abs(145, 1160, 410, 140), ...txt('Poppins|Medium', 17, 'rgba(1,77,60,0.8)'), lineHeight: '27px' }}>
          {session ? 'Pick a plan to get court discounts, priority booking and free drinks at Ash Lounge.' : 'Log in to see your plan, or explore what each membership includes.'}
        </p>
        <Img n={{ i: '372:553', rb: [153.7, 1356.5, 414.6, 1] }} ox={0} oy={0} ext="png" />
        <div style={{ ...abs(120, 1400, 465.1, 52), display: 'flex', justifyContent: 'center' }}><Button to="/membership#plans">View Membership Options</Button></div>
      </>
    )
  }
  const t = TIERS[plan.tier]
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
      <div style={{ ...abs(120, 1468, 465.1, 40), display: 'flex', justifyContent: 'center' }}>
        <Button size="sm" variant="green" onClick={onButton} style={{ width: 301.6, ...(confirm ? { background: '#b3261e', color: '#ffffff' } : null) }}>
          {plan.cancelled ? 'Renew Subscription' : confirm ? 'Tap again to cancel' : 'Cancel Subscription'}
        </Button>
      </div>
    </>
  )
}

// Points gauge (Figma 337:746): the grey track from the design plus a lime arc drawn from the real points
const GC = [1073.65, 475.53]
const arcPath = (pct) => {
  const r = 155; const a0 = (125.7 * Math.PI) / 180; const a1 = a0 + ((288.6 * Math.PI) / 180) * Math.max(0.001, pct)
  const p = (a) => `${GC[0] + r * Math.cos(a)} ${GC[1] + r * Math.sin(a)}`
  return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`
}
function PointsGauge({ points }) {
  const pct = Math.min(1, points / FREE_DAY_AT)
  const bebas = { ...txt('Bebas Neue|Regular', 75, LEAF), lineHeight: '69.7px', textAlign: 'center' }
  return (
    <div role="img" aria-label={`${points} of ${FREE_DAY_AT} points`}>
      <svg width="1440" height="700" style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible' }}>
        <path d={arcPath(1)} fill="none" stroke="#ffffff" strokeWidth="91" strokeLinecap="round" />
        <path d={arcPath(pct)} fill="none" stroke={LIME} strokeWidth="67" strokeLinecap="round" style={{ transition: 'd .6s ease' }} />
      </svg>
      <p style={{ ...abs(973.65, 398.5, 200, 60), ...bebas }}>{points}</p>
      <Img n={{ i: '337:745', rb: [1036, 470, 75, 5] }} ox={0} oy={0} ext="png" />
      <p style={{ ...abs(973.65, 485.4, 200, 60), ...bebas }}>{FREE_DAY_AT}</p>
      <p style={{ ...abs(973.65, 591.9, 200, 57), ...txt('Poppins|Bold', 40), textAlign: 'center' }}>{Math.round(pct * 100)}%</p>
    </div>
  )
}

// Reward cups (Figma 373:563 / 373:546 / 373:555) as one reusable card
const REWARDS = [
  { id: 'hot', title: 'Hot Spanish Latte', pts: 90, x: 120, y: 373, w: 215, h: 234, band: { top: 36, h: 49, pad: 26, titleY: 156, subY: 198 }, img: '373:574', imgBox: [49, 0, 116, 157], size: 16 },
  { id: 'pango', title: 'Pango Milkshake', pts: 150, x: 495, y: 373, w: 215, h: 234, band: { top: 36, h: 49, pad: 27, titleY: 156, subY: 198 }, img: '373:572', imgBox: [52, 0, 110, 150], size: 16 },
  { id: 'iced', title: 'Iced Spanish Latte', pts: 100, x: 264, y: 321, w: 306, h: 336, band: { top: 54, h: 70, pad: 38, titleY: 226, subY: 285 }, img: '337:760', imgBox: [69, 0, 168, 228], size: 22.9 },
]
function Rewards({ session, points, onRedeem }) {
  return REWARDS.map((r) => (
    <RewardCard key={r.id} x={r.x} y={r.y} w={r.w} h={r.h} band={r.band} img={asset(r.img)} imgBox={r.imgBox} title={r.title} sub={`${r.pts} Points`} titleSize={r.size}
      dim={session && points < r.pts} badge={session && points >= r.pts ? 'Redeem' : null} onClick={() => onRedeem(r)} />
  ))
}

const small = { margin: 0, ...fontStyle('Poppins|Regular', 16), lineHeight: '25px', color: GREEN }
const row = { display: 'flex', justifyContent: 'space-between', gap: 12, borderTop: '1px solid rgba(1,77,60,0.15)', padding: '8px 0' }
const payLabel = (p) => (p === 'door' ? 'At the door' : 'Visa')

export default function Profile() {
  const { toast } = useCart()
  const { hash } = useLocation()
  const nav = useNavigate()
  const { session } = useAccount()
  const [plan, setPlan] = useState(getPlan)
  const [points, setPoints] = useState(getPoints)
  useEffect(() => { setPlan(getPlan()); setPoints(getPoints()) }, [session?.email])
  const [grow, setGrow] = useState(0)
  const [pay, setPay] = useState(() => readJSON('pp-pay', 'door'))
  const t = plan && TIERS[plan.tier]
  const price = plan && (plan.billing === 'year' ? `$${t.year}/year` : `$${t.month}/month`)
  const bookings = session ? getBookings() : []
  const loginNote = (what) => (
    <div><p style={{ ...small, marginBottom: 10 }}>Log in to see your {what}.</p><Button size="sm" to="/login">Log in</Button></div>
  )
  const choosePay = (p) => { setPay(p); writeJSON('pp-pay', p); toast(`Payment method: ${payLabel(p)}`) }
  const pill = (key, text) => (
    <button type="button" onClick={() => choosePay(key)} className="pp-hit"
      style={{ border: 0, borderRadius: 100, padding: '8px 18px', marginRight: 10, cursor: 'pointer', ...fontStyle('Poppins|Bold', 14), background: pay === key ? GREEN : '#f3efe6', color: pay === key ? LIME : GREEN, transition: 'background-color .25s ease, color .25s ease' }}>{text}</button>
  )

  // the four rows from the design, plus "Booking History" in the same style (rows 80px apart so five fit)
  const SUBS = [
    { y: 1076, q: 'Booking History', a: !session ? loginNote('court bookings') : bookings.length ? (
      <div>
        {bookings.map((b) => (
          <div key={b.at} style={{ ...row, ...small, alignItems: 'center' }}>
            <span style={{ flex: 2 }}><b>{b.court}</b><br />{b.dateLabel} · {b.time} · {b.duration}</span>
            <span style={{ flex: 1 }}>{b.players} player{b.players > 1 ? 's' : ''}<br />{b.pay === 'visa' ? `Visa •••• ${b.last4}` : 'At the door'}</span>
            <b>${b.total}</b>
            <IconButton label="Download receipt" size={36} onClick={() => downloadReceipt(bookingSummary(b))}><DownloadIcon size={18} /></IconButton>
          </div>
        ))}
      </div>
    ) : (
      <div><p style={{ ...small, marginBottom: 10 }}>No court bookings yet.</p>
        <Button size="sm" to="/court-booking">Book a court</Button></div>
    ) },
    { y: 1156, q: 'Billing History', a: !session ? loginNote('payments') : !plan ? <p style={small}>No membership payments yet.</p> : (
      <div>
        <div style={{ ...row, borderTop: 0, ...small, fontWeight: 600 }}><span>Date</span><span>Plan</span><span>Amount</span></div>
        <div style={{ ...row, ...small }}><span>{fmtDate(plan.since)}</span><span>{plan.tier}, {plan.billing === 'year' ? 'yearly' : 'monthly'}</span><span>${plan.billing === 'year' ? t.year : t.month}</span></div>
      </div>
    ) },
    { y: 1236, q: 'Change Payment Method', a: !session ? loginNote('payment method') : (
      <div><p style={{ ...small, marginBottom: 10 }}>How would you like to pay for your plan and court bookings?</p>{pill('door', 'At the door')}{pill('visa', 'Visa')}</div>
    ) },
    { y: 1316, q: 'Manage Subscription', a: !session ? loginNote('subscription') : !plan ? (
      <div><p style={{ ...small, marginBottom: 10 }}>You don't have a membership yet.</p><Button size="sm" to="/membership#plans">View Membership Options</Button></div>
    ) : (
      <div>
        <p style={{ ...small, marginBottom: 10 }}>Current plan: <b>{plan.tier}</b>, {price}{plan.cancelled ? ' (cancelled)' : ''}. Switch to another plan anytime; the new price starts on your next billing date.</p>
        <Button size="sm" to="/membership#plans">Change plan</Button>
      </div>
    ) },
    { y: 1396, q: 'More Subscription Details', a: !session ? loginNote('account details') : (
      <div style={small}>
        <div style={{ ...row, borderTop: 0 }}><span>Membership</span><b>{plan ? plan.tier : 'None yet'}</b></div>
        {plan && <div style={row}><span>Member since</span><b>{fmtDate(plan.since)}</b></div>}
        {plan && <div style={row}><span>{plan.cancelled ? 'Ends on' : 'Renews on'}</span><b>{fmtDate(plan.next)}</b></div>}
        <div style={row}><span>Loyalty points</span><b>{points}</b></div>
        <div style={row}><span>Payment method</span><b>{payLabel(pay)}</b></div>
        <div style={row}><span>Court bookings</span><b>{bookings.length}</b></div>
      </div>
    ) },
  ]

  const onRedeem = (r) => {
    if (!session) { toast('Log in to collect points and redeem rewards'); return nav('/login') }
    if (points < r.pts) return toast(`You need ${r.pts - points} more points for a ${r.title}. Every court booking earns 50`)
    if (!redeem(r.pts)) return undefined
    setPoints(getPoints())
    return toast(`${r.title} redeemed! Show this profile at the Ash Lounge counter. Code ASH-${Math.random().toString(36).slice(2, 7).toUpperCase()}`)
  }
  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} />,
    '372:541': () => <PlanCard key="plan" plan={plan} setPlan={setPlan} toast={toast} session={session} />,
    '337:746': () => <PointsGauge key="gauge" points={session ? points : 0} />,
    '373:563': () => null, '373:555': () => null,
    '373:546': () => <Rewards key="rewards" session={session} points={points} onRedeem={onRedeem} />,
    subs: () => <Accordion key="subs" x={628} items={SUBS} fill="#ffffff" onGrow={setGrow} initial={hash === '#bookings' ? 0 : -1} />,
  }
  useEffect(() => { if (hash === '#bookings') scrollToId('bookings', { block: 'center', delay: 400 }) }, [hash])
  return (
    <Frame data={data} custom={custom} stretch={{ '330:1494': grow, '330:1497': grow }} shifts={[{ y: HEADER_Y, h: HEADER_H }, { y: ROWS_END, h: grow }]}>
      <AccountHeader toast={toast} />
      <span id="bookings" style={{ position: 'absolute', top: 1076 + HEADER_H, left: 0, width: 1, height: 1 }} />
    </Frame>
  )
}
