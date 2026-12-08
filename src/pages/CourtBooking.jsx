import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import data from '../data/courtbooking.json'
import { Frame } from '../components/Frame.jsx'
import { Nav, Footer } from '../components/Chrome.jsx'
import Modal from '../components/Modal.jsx'
import { useCart } from '../components/cart.jsx'
import { addBooking, getSession, nextReceiptNo } from '../lib/account.js'
import { COURTS, HOURS, PLAYERS, upcomingDays, bookingSummary, availableTimes, reserveSlot } from '../lib/booking.js'
import { Button, Dropdown } from '../components/ui.jsx'
import { GREEN, LIME, abs, txt } from '../lib/theme.js'
import { scrollToId } from '../lib/dom.js'
import SummaryModal from '../components/Summary.jsx'
import VisaForm from '../components/VisaForm.jsx'
import CourtCard from '../components/CourtCard.jsx'

const COURT_KEY = { 'Outdoors Standard Court': 'outdoor', 'indoors Standard Court': 'indoor' }
const CARDS = { outdoor: [120, 804, 571.2, 468], indoor: [749, 804, 571.2, 468] }
const DURATIONS = [['1', '1 hour'], ['1.5', '1.5 hours'], ['2', '2 hours'], ['day', 'Full day']]
const CHECKOUT = ['321:530', '321:553', '330:1308', '330:1304', '330:1306', '471:567', '471:565'] // "Checkout" section from the design
const PANEL_Y = 1302
const PANEL_H = 300
const FOOTER_Y = 1797
// Steps: 1 choose a court -> 2 booking details (opens under the courts) -> 3 checkout (payment) -> summary -> confirm
const shiftFor = (step) => (step === 1 ? 1330 - FOOTER_Y : step === 2 ? PANEL_Y + PANEL_H + 58 - FOOTER_Y : PANEL_H + 30)

function Labeled({ x, y, w, label, children }) {
  return (
    <>
      <span style={{ position: 'absolute', left: x, top: y, ...txt('Poppins|Bold', 20) }}>{label}</span>
      <div style={{ ...abs(x, y + 36, w, 45.1) }}>{children}</div>
    </>
  )
}

export default function CourtBooking() {
  const { toast } = useCart()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const days = useMemo(() => upcomingDays(), [])
  const [court, setCourt] = useState(null) // 'outdoor' | 'indoor'
  const [atCheckout, setAtCheckout] = useState(false)
  const [date, setDate] = useState(() => (days.find((d) => d.iso === params.get('date')) || days[0]).iso)
  const [time, setTime] = useState(() => (HOURS.includes(params.get('time')) ? params.get('time') : '9:30 AM'))
  const [dur, setDur] = useState('1')
  const [players, setPlayers] = useState(() => Number(params.get('players')) || 4)
  const [modal, setModal] = useState(null) // 'visa' | 'summary'
  const [pay, setPay] = useState(null) // { method: 'door' | 'visa', last4 }
  useEffect(() => { if (params.get('date')) toast('Your date, time and players are filled in. Choose a court to continue') }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const step = !court ? 1 : atCheckout ? 3 : 2
  const c = court && COURTS[court]
  const total = c ? (dur === 'day' ? c.day : c.hour * Number(dur)) : 0
  const day = days.find((d) => d.iso === date)
  const durLabel = DURATIONS.find((d) => d[0] === dur)[1]
  const [draft, setDraft] = useState(null) // the booking shown in the summary, with its reserved receipt number
  const times = c ? availableTimes(court, date, dur) : []
  const startLabel = dur === 'day' ? '8:00 AM' : time
  // keep the start time valid: booked and past times are not offered
  useEffect(() => { if (times.length && !times.includes(time)) setTime(times[0]) }, [court, date, dur]) // eslint-disable-line react-hooks/exhaustive-deps
  const openSummary = (p) => {
    setPay(p)
    setDraft({ no: nextReceiptNo('PP'), court: c.name, courtKey: court, date, dateLabel: day.long, time: startLabel, dur, duration: durLabel, players, total, pay: p.method, last4: p.last4 || '', at: Date.now() })
    setModal('summary')
  }

  const onAction = (lk) => {
    if (!lk.startsWith('#pay:')) return
    if (lk === '#pay:visa') return setModal('visa')
    return openSummary({ method: 'door' })
  }
  const confirm = () => {
    const b = draft
    reserveSlot(b.courtKey, b.date, b.time, b.dur)
    if (getSession()) addBooking(b)
    setModal(null); setCourt(null); setAtCheckout(false)
    toast(`Booked! ${c.name}, ${day.long} at ${b.time}. ${pay.method === 'door' ? `Pay $${total} at the door.` : `Visa •••• ${pay.last4}.`}`)
    if (getSession()) setTimeout(() => navigate('/profile#bookings'), 900)
    else setTimeout(() => toast('Log in next time to collect stamps and keep your booking history'), 2600)
  }

  const custom = {
    '322:715': () => <CourtCard key="outdoor" x={120} y={804} name={COURTS.outdoor.name} photo="322-720" hour={COURTS.outdoor.hour} day={COURTS.outdoor.day} />,
    '322:721': () => <CourtCard key="indoor" x={749} y={804} name={COURTS.indoor.name} photo="322-726" hour={COURTS.indoor.hour} day={COURTS.indoor.day} />,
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
          <button type="button" onClick={() => { setCourt(key); scrollToId('details', { delay: 380 }) }} className="pp-hit"
            style={{ ...abs(x, y, w, h), borderRadius: 18.5, border: 0, padding: 0, cursor: 'pointer', background: GREEN }}>
            <span style={txt('Poppins|Bold', 18.9, LIME)}>{on ? 'Selected ✓' : 'Select'}</span>
          </button>
        </div>
      )
    },
  }


  return (
    <Frame data={data} custom={custom} onAction={onAction}
      shifts={[{ y: 1295, h: shiftFor(step) }]} hidden={step === 3 ? [] : CHECKOUT}>
      <span id="courts" style={{ position: 'absolute', top: 640, left: 0, width: 1, height: 1 }} />
      <span id="details" style={{ position: 'absolute', top: PANEL_Y - 150, left: 0, width: 1, height: 1 }} />
      <span id="checkout" style={{ position: 'absolute', top: 1300 + PANEL_H + 30, left: 0, width: 1, height: 1 }} />

      {/* Step 2: booking details, opens under the courts once one is selected */}
      {c && (
        <div style={{ ...abs(120, PANEL_Y, 1200, PANEL_H), borderRadius: 20, background: '#ffffff', zIndex: 3, animation: 'pp-fade .35s ease' }}>
          <p style={{ ...abs(31, 20, 800, 60), ...txt('Bebas Neue|Regular', 50) }}>Your booking details</p>
          <p style={{ ...abs(31, 76, 900, 30), ...txt('Poppins|Medium', 18, 'rgba(1,77,60,0.75)') }}>{c.name} · ${c.hour}/hour · ${c.day}/day</p>
          <Labeled x={31} y={120} w={300} label="Date"><Dropdown label="Date" value={date} options={days.map((d) => [d.iso, d.long])} onChange={setDate} style={{ inset: 0 }} fontSize={18} /></Labeled>
          <Labeled x={351} y={120} w={200} label="Start time">{times.length
            ? <Dropdown label="Start time" value={dur === 'day' ? times[0] : time} options={times.map((h) => [h, dur === 'day' ? 'Open to close' : h])} onChange={setTime} style={{ inset: 0 }} fontSize={18} />
            : <span style={{ display: 'flex', alignItems: 'center', height: '100%', ...txt('Poppins|Medium', 15, '#c0392b') }}>Fully booked</span>}</Labeled>
          <Labeled x={571} y={120} w={200} label="Duration"><Dropdown label="Duration" value={dur} options={DURATIONS} onChange={setDur} style={{ inset: 0 }} fontSize={18} /></Labeled>
          <span style={{ position: 'absolute', left: 791, top: 120, ...txt('Poppins|Bold', 20) }}>Players</span>
          <div role="radiogroup" aria-label="Players" style={{ position: 'absolute', left: 791, top: 156, display: 'flex', gap: 10 }}>
            {PLAYERS.map((p) => (
              <button key={p} type="button" role="radio" aria-checked={players === p} onClick={() => setPlayers(p)} className="pp-hit"
                style={{ width: 86, height: 45.1, borderRadius: 100, border: `1.5px solid ${GREEN}`, cursor: 'pointer', background: players === p ? GREEN : '#ffffff', ...txt('Poppins|Bold', 18, players === p ? LIME : GREEN), transition: 'background-color .25s ease, color .25s ease' }}>{p}</button>
            ))}
          </div>
          <span style={{ ...abs(31, 228, 1138, 1), background: 'rgba(1,77,60,0.25)' }} />
          <p style={{ position: 'absolute', left: 31, top: 244, ...txt('Poppins|Bold', 26.9) }}>Total: ${total}</p>
          <div style={{ position: 'absolute', right: 31, top: 240 }}>
            <Button onClick={() => { if (!times.length) return toast('That day is fully booked for this duration. Pick another date or a shorter time'); setAtCheckout(true); return scrollToId('checkout', { delay: 380 }) }}>{atCheckout ? 'Choose a payment method below' : 'Continue to checkout'}</Button>
          </div>
        </div>
      )}

      <Modal open={modal === 'visa'} w={560} label="Pay via Visa" onClose={() => setModal(null)}>
        <VisaForm total={total} onCancel={() => setModal(null)} onDone={(last4) => openSummary({ method: 'visa', last4 })} />
      </Modal>

      <SummaryModal open={modal === 'summary'} summary={draft && bookingSummary(draft)} intro="Check your booking before confirming." onClose={() => setModal(null)}
        onBack={() => setModal(pay?.method === 'visa' ? 'visa' : null)} onConfirm={confirm} confirmLabel="Confirm booking" />
    </Frame>
  )
}
