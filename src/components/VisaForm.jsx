// Demo Visa form: checks each field like a real card form (errors show under the field), nothing is charged.
import { useState } from 'react'
import { CARD_CHECKS, CARD_FORMAT } from '../lib/card.js'
import { Button } from './ui.jsx'
import { GREEN, txt } from '../lib/theme.js'

const FIELDS = [
  { k: 'name', label: 'Name on card', auto: 'cc-name', placeholder: 'Yasmine El Hariri' },
  { k: 'num', label: 'Card number', auto: 'cc-number', placeholder: '4242 4242 4242 4242', numeric: true },
  { k: 'exp', label: 'Expiry', auto: 'cc-exp', placeholder: 'MM/YY', numeric: true, half: true },
  { k: 'cvc', label: 'CVC', auto: 'cc-csc', placeholder: '123', numeric: true, half: true },
]
const RED = '#c0392b'

export default function VisaForm({ total, onCancel, onDone }) {
  const [c, setC] = useState({ name: '', num: '', exp: '', cvc: '' })
  const [err, setErr] = useState({})
  const check = (k, v = c[k]) => setErr((e) => ({ ...e, [k]: CARD_CHECKS[k](v) }))
  const submit = (e) => {
    e.preventDefault()
    const all = Object.fromEntries(FIELDS.map(({ k }) => [k, CARD_CHECKS[k](c[k])]))
    setErr(all)
    const first = FIELDS.find(({ k }) => all[k])
    if (first) return document.getElementById(`visa-${first.k}`)?.focus()
    return onDone(c.num.slice(-4))
  }
  const field = ({ k, label, auto, placeholder, numeric, half }) => (
    <label key={k} style={{ display: 'block', ...txt('Poppins|Bold', 16), flex: half ? 1 : undefined, marginTop: 12 }}>
      {label}
      <input id={`visa-${k}`} className="pp-input pp-field2" value={c[k]} placeholder={placeholder} autoComplete={auto} inputMode={numeric ? 'numeric' : undefined}
        aria-invalid={!!err[k]} aria-describedby={err[k] ? `visa-${k}-err` : undefined}
        onChange={(e) => { const v = CARD_FORMAT[k](e.target.value); setC({ ...c, [k]: v }); if (err[k]) check(k, v) }}
        onBlur={() => c[k] && check(k)}
        style={{ width: '100%', height: 45, borderRadius: 10, border: 0, background: GREEN, padding: '0 16px', boxSizing: 'border-box', ...txt('Poppins|Regular', 18, '#ffffff'), outline: 'none', marginTop: 6, boxShadow: err[k] ? `0 0 0 2px ${RED}` : 'none' }} />
      <span id={`visa-${k}-err`} role="alert" style={{ display: 'block', minHeight: 20, marginTop: 4, ...txt('Poppins|Medium', 13, RED) }}>{err[k]}</span>
    </label>
  )
  return (
    <form onSubmit={submit} noValidate style={{ background: '#ffffff', borderRadius: 20, padding: '30px 40px', boxSizing: 'border-box' }}>
      <p style={{ ...txt('Bebas Neue|Regular', 44), marginBottom: 2 }}>Pay via Visa</p>
      <p style={txt('Poppins|Medium', 14, 'rgba(1,77,60,0.7)')}>Demo checkout: no real payment is taken yet.</p>
      {FIELDS.filter((f) => !f.half).map(field)}
      <div style={{ display: 'flex', gap: 16 }}>{FIELDS.filter((f) => f.half).map(field)}</div>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', marginTop: 10 }}>
        <Button variant="green" onClick={onCancel}>Back</Button>
        <Button type="submit">Continue · ${total}</Button>
      </div>
    </form>
  )
}
