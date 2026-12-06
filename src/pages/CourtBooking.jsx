import { useState } from 'react'
import data from '../data/courtbooking.json'
import { Frame, fontStyle } from '../Frame.jsx'
import { Nav, Footer, MAIN_NAV } from '../Chrome.jsx'
import Modal from '../Modal.jsx'
import { Chevron } from '../Accordion.jsx'
import { useCart } from '../cart.jsx'
import { addBooking } from '../account.js'

const GREEN = '#014d3c'
const LIME = '#aed138'
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
// Courts are open 08:00 – 00:00 (Homepage, Opening hours)
const HOURS = Array.from({ length: 32 }, (_, i) => {
  const m = 8 * 60 + i * 30
  const h = Math.floor(m / 60), mm = m % 60
  return `${((h + 11) % 12) + 1}:${mm ? '30' : '00'} ${h < 12 ? 'am' : 'pm'}`
})
const COURTS = {
  'Outdoors Standard Court': { card: [120, 804, 571.2, 468], hour: 10, day: 35 },
  'indoors Standard Court': { card: [749, 804, 571.2, 468], hour: 8, day: 30 },
}

// One dropdown row of the Time pop up (label + 511.7 x 45.1 dark field + lime chevron)
function Field({ label, labelY, boxY, value, options, onChange }) {
  return (
    <>
      <label htmlFor={'f-' + label} style={{ position: 'absolute', left: 68.7, top: labelY, ...fontStyle('Poppins|Bold', 26.9), color: GREEN, lineHeight: 'normal' }}>{label}</label>
      <select id={'f-' + label} className="pp-select" value={value} onChange={(e) => onChange(e.target.value)}
        style={{ position: 'absolute', left: 50.4, top: boxY, width: 511.7, height: 45.1, borderRadius: 5, border: 0, background: GREEN, padding: '0 50px 0 18.4px', ...fontStyle('Poppins|Regular', 26.9), color: LIME, lineHeight: 'normal' }}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <span style={{ position: 'absolute', left: 522.4, top: boxY + 17.2, pointerEvents: 'none' }}><Chevron color={LIME} w={20.4} h={10.4} stroke={1.5} /></span>
    </>
  )
}

export default function CourtBooking() {
  const { toast } = useCart()
  const [picking, setPicking] = useState(null) // court name while the pop up is open
  const [booking, setBooking] = useState(null) // { court, day, month, hour }
  const [day, setDay] = useState('13')
  const [month, setMonth] = useState('December')
  const [hour, setHour] = useState('9:30 am')
  const daysIn = new Date(2027, MONTHS.indexOf(month) + 1, 0).getDate()
  const days = Array.from({ length: daysIn }, (_, i) => String(i + 1))

  const confirmTime = () => {
    const d = Math.min(Number(day), daysIn)
    const b = { court: picking, day: String(d), month, hour }
    setBooking(b)
    setPicking(null)
    toast(`${picking.replace(/^indoors/, 'Indoors')} · ${d} ${month} · ${hour}`)
    setTimeout(() => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }

  const onAction = (lk) => {
    if (!lk.startsWith('#pay:')) return
    if (!booking) {
      toast('Choose a court and time first')
      return document.getElementById('courts')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    const how = lk.slice(5)
    addBooking({ ...booking, pay: how, at: Date.now() })
    const name = booking.court.replace(/^indoors/, 'Indoors')
    toast(how === 'door'
      ? `Court booked! ${name}, ${booking.day} ${booking.month} at ${booking.hour}. Pay at the door.`
      : `Booking saved: ${name}, ${booking.day} ${booking.month} at ${booking.hour}. Online Visa payment isn’t connected yet.`)
    setBooking(null)
  }

  const custom = {
    nav: () => <Nav key="nav" {...MAIN_NAV} active="HOME" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} mark="courtbooking" />,
    // "Select" buttons (Figma 392:563 / 392:571): open the Time pop up overlay
    select: (n) => {
      const [x, y, w, h] = n.b
      const on = booking && booking.court === n.court
      const c = COURTS[n.court].card
      return (
        <div key={n.i}>
          <div style={{ position: 'absolute', left: c[0], top: c[1], width: c[2], height: c[3], borderRadius: 20, pointerEvents: 'none',
            boxShadow: on ? `inset 0 0 0 3px ${LIME}, 0 10px 30px rgba(1,77,60,0.18)` : 'none', transition: 'box-shadow .3s ease' }} />
          <button type="button" onClick={() => setPicking(n.court)} className="pp-hit"
            style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18.5, border: 0, padding: 0, cursor: 'pointer',
              background: on ? LIME : GREEN, transition: 'background-color .3s ease' }}>
            <span style={{ ...fontStyle('Poppins|Bold', 18.9), color: on ? GREEN : LIME, lineHeight: 'normal' }}>{on ? 'Selected' : 'Select'}</span>
          </button>
        </div>
      )
    },
  }

  return (
    <Frame data={data} custom={custom} onAction={onAction}>
      <span id="courts" style={{ position: 'absolute', top: 640, left: 0, width: 1, height: 1 }} />
      <span id="checkout" style={{ position: 'absolute', top: 1300, left: 0, width: 1, height: 1 }} />
      <Modal open={!!picking} w={612.7} h={502} label="Choose your time">
        <div style={{ position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 20 }} />
        <Field label="Day" labelY={20.4} boxY={65.4} value={day} options={days} onChange={setDay} />
        <Field label="Month" labelY={134.1} boxY={181.3} value={month} options={MONTHS} onChange={setMonth} />
        <Field label="Hour" labelY={251} boxY={296.1} value={hour} options={HOURS} onChange={setHour} />
        <button type="button" onClick={confirmTime} className="pp-hit"
          style={{ position: 'absolute', left: 387.2, top: 410.8, width: 163, height: 52, borderRadius: 100, border: 0, padding: 0, background: LIME, cursor: 'pointer' }}>
          <span style={{ position: 'absolute', left: 24, top: 14, ...fontStyle('Poppins|Bold', 16), color: GREEN, lineHeight: 'normal', whiteSpace: 'nowrap' }}>Sounds Good!</span>
        </button>
      </Modal>
    </Frame>
  )
}
