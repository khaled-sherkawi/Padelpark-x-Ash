import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import data from '../data/courtbooking.json'
import { Frame, fontStyle } from '../Frame.jsx'
import { Nav, Footer } from '../Chrome.jsx'
import Modal from '../Modal.jsx'
import { Chevron } from '../Accordion.jsx'
import { useCart } from '../cart.jsx'
import { addBooking, getSession } from '../account.js'
import { COURTS, HOURS, PLAYERS, playersLabel, upcomingDays } from '../booking.js'

const GREEN = '#014d3c'
const LIME = '#aed138'
const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
const txt = (f, z, c = GREEN) => ({ ...fontStyle(f, z), color: c, lineHeight: 'normal', margin: 0 })
const COURT_KEY = { 'Outdoors Standard Court': 'outdoor', 'indoors Standard Court': 'indoor' }
const CARDS = { outdoor: [120, 804, 571.2, 468], indoor: [749, 804, 571.2, 468] }
const DURATIONS = [['1', '1 hour'], ['1.5', '1.5 hours'], ['2', '2 hours'], ['day', 'Full day']]
const PANEL_Y = 1302
const PANEL_H = 330 // panel 300 + 30 gap; everything below moves down by this when it opens

// dark dropdown field in the style of the Figma "Time pop up"
function Field({ x, y, w, label, value, options, onChange }) {
  return (
    <>
      <label htmlFor={'f-' + label} style={{ position: 'absolute', left: x, top: y, ...txt('Poppins|Bold', 20) }}>{label}</label>
      <select id={'f-' + label} className="pp-select" value={value} onChange={(e) => onChange(e.target.value)}
        style={{ ...abs(x, y + 36, w, 45.1), borderRadius: 5, border: 0, background: GREEN, padding: '0 44px 0 16px', ...txt('Poppins|Regular', 20, LIME) }}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
      <span style={{ position: 'absolute', left: x + w - 34, top: y + 36 + 17.4, pointerEvents: 'none' }}><Chevron color={LIME} w={20.4} h={10.4} stroke={1.5} /></span>
    </>
  )
}

const luhn = (num) => {
  const d = num.replace(/\D/g, ''); if (d.length < 13 || d.length > 19) return false
  let sum = 0; let alt = false
  for (let i = d.length - 1; i >= 0; i--) { let n = Number(d[i]); if (alt) { n *= 2; if (n > 9) n -= 9 } sum += n; alt = !alt }
  return sum % 10 === 0
}

// Demo Visa form: validates like a real card form, but nothing is charged (needs a payment provider later)
function VisaForm({ total, onCancel, onDone }) {
  const [c, setC] = useState({ name: '', num: '', exp: '', cvc: '' })
  const [err, setErr] = useState('')
  const set = (k) => (e) => {
    let v = e.target.value
    if (k === 'num') v = v.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim()
    if (k === 'exp') v = v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')
    if (k === 'cvc') v = v.replace(/\D/g, '').slice(0, 4)
    setC({ ...c, [k]: v }); setErr('')
  }
  const submit = (e) => {
    e.preventDefault()
    const [mm, yy] = c.exp.split('/').map(Number)
    const now = new Date(); const expEnd = new Date(2000 + (yy || 0), mm || 0, 1)
    if (!c.name.trim()) return setErr('Please enter the name on the card.')
    if (!/^4/.test(c.num) || !luhn(c.num)) return setErr('Please enter a valid Visa card number (starts with 4).')
    if (!(mm >= 1 && mm <= 12) || expEnd <= now) return setErr('Please enter a valid expiry date (MM/YY).')
    if (c.cvc.length < 3) return setErr('Please enter the 3 digit security code.')
    return onDone(c.num.slice(-4))
  }
  const input = { width: '100%', height: 45, borderRadius: 5, border: 0, background: GREEN, padding: '0 16px', boxSizing: 'border-box', ...txt('Poppins|Regular', 18, '#ffffff'), outline: 'none' }
  const lab = { display: 'block', marginBottom: 6, ...txt('Poppins|Bold', 16) }
  return (
    <form onSubmit={submit} noValidate style={{ position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 20, padding: '30px 40px', boxSizing: 'border-box' }}>
      <p style={{ ...txt('Bebas Neue|Regular', 44), marginBottom: 2 }}>Pay via Visa</p>
      <p style={{ ...txt('Poppins|Medium', 14, 'rgba(1,77,60,0.7)'), marginBottom: 18 }}>Demo checkout: no real payment is taken yet.</p>
      <label style={lab}>Name on card<input className="pp-input pp-card" value={c.name} onChange={set('name')} autoComplete="cc-name" style={{ ...input, marginTop: 6 }} /></label>
      <label style={{ ...lab, marginTop: 14 }}>Card number<input className="pp-input pp-card" inputMode="numeric" placeholder="4242 4242 4242 4242" value={c.num} onChange={set('num')} autoComplete="cc-number" style={{ ...input, marginTop: 6 }} /></label>
      <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
        <label style={{ ...lab, flex: 1 }}>Expiry<input className="pp-input pp-card" inputMode="numeric" placeholder="MM/YY" value={c.exp} onChange={set('exp')} autoComplete="cc-exp" style={{ ...input, marginTop: 6 }} /></label>
        <label style={{ ...lab, flex: 1 }}>CVC<input className="pp-input pp-card" inputMode="numeric" placeholder="123" value={c.cvc} onChange={set('cvc')} autoComplete="cc-csc" style={{ ...input, marginTop: 6 }} /></label>
      </div>
      <p role="alert" className="pp-error" style={{ minHeight: 24, marginTop: 10, textAlign: 'left' }}>{err}</p>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', marginTop: 4 }}>
        <button type="button" onClick={onCancel} className="pp-hit" style={{ height: 52, padding: '0 26px', borderRadius: 100, border: `1.5px solid ${GREEN}`, background: '#ffffff', cursor: 'pointer', ...txt('Poppins|Bold', 16) }}>Back</button>
        <button type="submit" className="pp-hit" style={{ height: 52, padding: '0 26px', borderRadius: 100, border: 0, background: LIME, cursor: 'pointer', ...txt('Poppins|Bold', 16) }}>Continue · ${total}</button>
      </div>
    </form>
  )
}

export default function CourtBooking() {
  const { toast } = useCart()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const days = useMemo(() => upcomingDays(), [])
  const [court, setCourt] = useState(null) // 'outdoor' | 'indoor'
  const [date, setDate] = useState(() => (days.find((d) => d.iso === params.get('date')) || days[0]).iso)
  const [time, setTime] = useState(() => (HOURS.includes(params.get('time')) ? params.get('time') : '9:30 AM'))
  const [dur, setDur] = useState('1')
  const [players, setPlayers] = useState(() => Number(params.get('players')) || 4)
  const [step, setStep] = useState(null) // 'visa' | 'summary'
  const [pay, setPay] = useState(null) // { method: 'door' | 'visa', last4 }
  useEffect(() => { if (params.get('date')) toast('Your date, time and players are filled in. Choose a court to continue') }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const c = court && COURTS[court]
  const total = c ? (dur === 'day' ? c.day : c.hour * Number(dur)) : 0
  const day = days.find((d) => d.iso === date)
  const scrollTo = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 380)

  const choose = (key) => { setCourt(key); scrollTo('details') }
  const onAction = (lk) => {
    if (!lk.startsWith('#pay:')) return
    if (!court) { toast('Choose a court first'); return scrollTo('courts') }
    if (lk === '#pay:visa') return setStep('visa')
    setPay({ method: 'door' }); return setStep('summary')
  }
  const confirm = () => {
    addBooking({ court: c.name, date, dateLabel: day.long, time, duration: DURATIONS.find((d) => d[0] === dur)[1], players, total, pay: pay.method, last4: pay.last4 || '', at: Date.now() })
    setStep(null); setCourt(null)
    toast(`Booked! ${c.name}, ${day.long} at ${time}. ${pay.method === 'door' ? `Pay $${total} at the door.` : `Visa •••• ${pay.last4}.`}`)
    if (getSession()) setTimeout(() => navigate('/profile#bookings'), 900)
  }

  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} />,
    // "Select" buttons (Figma 392:563 / 392:571)
    select: (n) => {
      const [x, y, w, h] = n.b
      const key = COURT_KEY[n.court]
      const on = court === key
      const card = CARDS[key]
      return (
        <div key={n.i}>
          <div style={{ ...abs(card[0], card[1], card[2], card[3]), borderRadius: 20, pointerEvents: 'none', boxShadow: on ? `0 0 0 3px ${GREEN}, 0 14px 34px rgba(1,77,60,0.22)` : 'none', transition: 'box-shadow .3s ease' }} />
          <button type="button" onClick={() => choose(key)} className="pp-hit"
            style={{ ...abs(x, y, w, h), borderRadius: 18.5, border: 0, padding: 0, cursor: 'pointer', background: GREEN }}>
            <span style={txt('Poppins|Bold', 18.9, LIME)}>{on ? 'Selected ✓' : 'Select'}</span>
          </button>
        </div>
      )
    },
  }

  const summaryRows = c && [
    ['Court', c.name], ['Date', day.long], ['Time', time], ['Duration', DURATIONS.find((d) => d[0] === dur)[1]], ['Players', playersLabel(players)],
    ['Payment', pay?.method === 'visa' ? `Visa •••• ${pay.last4}` : 'At the door'],
  ]

  return (
    <Frame data={data} custom={custom} onAction={onAction} shifts={[{ y: 1295, h: court ? PANEL_H : 0, ids: ['330:1309'] }]}>
      <span id="courts" style={{ position: 'absolute', top: 640, left: 0, width: 1, height: 1 }} />
      <span id="details" style={{ position: 'absolute', top: PANEL_Y - 150, left: 0, width: 1, height: 1 }} />
      <span id="checkout" style={{ position: 'absolute', top: 1300 + (court ? PANEL_H : 0), left: 0, width: 1, height: 1 }} />

      {/* Step 2: booking details, opens under the courts once one is selected */}
      <div aria-hidden={!court} style={{ ...abs(120, PANEL_Y, 1200, 300), borderRadius: 20, background: '#ffffff', overflow: 'hidden', zIndex: 2,
        opacity: court ? 1 : 0, transform: court ? 'none' : 'translateY(-16px)', pointerEvents: court ? 'auto' : 'none', transition: 'opacity .35s ease, transform .35s ease' }}>
        {c && (
          <>
            <p style={{ ...abs(31, 20, 800, 60), ...txt('Bebas Neue|Regular', 50) }}>Your booking details</p>
            <p style={{ ...abs(31, 76, 900, 30), ...txt('Poppins|Medium', 18, 'rgba(1,77,60,0.75)') }}>{c.name} · ${c.hour}/hour · ${c.day}/day</p>
            <Field x={31} y={120} w={300} label="Date" value={date} options={days.map((d) => [d.iso, d.long])} onChange={setDate} />
            <Field x={351} y={120} w={200} label="Start time" value={time} options={HOURS.map((h) => [h, h])} onChange={setTime} />
            <Field x={571} y={120} w={200} label="Duration" value={dur} options={DURATIONS} onChange={setDur} />
            <p style={{ position: 'absolute', left: 791, top: 120, ...txt('Poppins|Bold', 20) }}>Players</p>
            <div role="radiogroup" aria-label="Players" style={{ position: 'absolute', left: 791, top: 156, display: 'flex', gap: 10 }}>
              {PLAYERS.map((p) => (
                <button key={p} type="button" role="radio" aria-checked={players === p} onClick={() => setPlayers(p)} className="pp-hit"
                  style={{ width: 86, height: 45.1, borderRadius: 100, border: `1.5px solid ${GREEN}`, cursor: 'pointer', background: players === p ? GREEN : '#ffffff', ...txt('Poppins|Bold', 18, players === p ? LIME : GREEN), transition: 'background-color .25s ease, color .25s ease' }}>{p}</button>
              ))}
            </div>
            <span style={{ ...abs(31, 228, 1138, 1), background: 'rgba(1,77,60,0.25)' }} />
            <p style={{ position: 'absolute', left: 31, top: 244, ...txt('Poppins|Bold', 26.9) }}>Total: ${total}</p>
            <button type="button" onClick={() => scrollTo('checkout')} className="pp-hit"
              style={{ ...abs(905, 240, 264, 52), borderRadius: 100, border: 0, background: LIME, cursor: 'pointer', ...txt('Poppins|Bold', 16) }}>Continue to checkout</button>
          </>
        )}
      </div>

      <Modal open={step === 'visa'} w={560} h={560} label="Pay via Visa" onClose={() => setStep(null)}>
        <VisaForm total={total} onCancel={() => setStep(null)} onDone={(last4) => { setPay({ method: 'visa', last4 }); setStep('summary') }} />
      </Modal>

      <Modal open={step === 'summary'} w={560} h={600} label="Booking summary" onClose={() => setStep(null)}>
        {c && (
          <div style={{ position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 20, padding: '30px 40px', boxSizing: 'border-box' }}>
            <p style={{ ...txt('Bebas Neue|Regular', 44) }}>Booking summary</p>
            <p style={{ ...txt('Poppins|Medium', 14, 'rgba(1,77,60,0.7)'), marginBottom: 14 }}>Check your booking before confirming.</p>
            {summaryRows.map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderTop: '1px solid rgba(1,77,60,0.15)' }}>
                <span style={txt('Poppins|Medium', 17)}>{k}</span><span style={txt('Poppins|Bold', 17)}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', marginTop: 8, borderRadius: 14, background: GREEN }}>
              <span style={txt('Poppins|Bold', 20, '#ffffff')}>Total</span><span style={txt('Poppins|Bold', 26.9, LIME)}>${total}</span>
            </div>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', marginTop: 22 }}>
              <button type="button" onClick={() => setStep(pay?.method === 'visa' ? 'visa' : null)} className="pp-hit" style={{ height: 52, padding: '0 26px', borderRadius: 100, border: `1.5px solid ${GREEN}`, background: '#ffffff', cursor: 'pointer', ...txt('Poppins|Bold', 16) }}>Back</button>
              <button type="button" onClick={confirm} className="pp-hit" style={{ height: 52, padding: '0 30px', borderRadius: 100, border: 0, background: LIME, cursor: 'pointer', ...txt('Poppins|Bold', 16) }}>Confirm booking</button>
            </div>
          </div>
        )}
      </Modal>
    </Frame>
  )
}
