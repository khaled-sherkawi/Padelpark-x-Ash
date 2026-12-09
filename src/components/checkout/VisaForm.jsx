// Demo Visa form: each field is checked like a real card form (the error shows under the field); nothing is charged
import { useState } from 'react'
import { cardChecks, cardFormat } from '../../utils/validation.js'
import Button from '../ui/Button.jsx'
import TextField from '../ui/TextField.jsx'
import styles from './VisaForm.module.css'

const FIELDS = [
  { key: 'name', label: 'Name on card', autoComplete: 'cc-name', placeholder: 'Yasmine El Hariri' },
  { key: 'number', label: 'Card number', autoComplete: 'cc-number', placeholder: '4242 4242 4242 4242', numeric: true },
  { key: 'expiry', label: 'Expiry', autoComplete: 'cc-exp', placeholder: 'MM/YY', numeric: true, half: true },
  { key: 'cvc', label: 'CVC', autoComplete: 'cc-csc', placeholder: '123', numeric: true, half: true },
]

export default function VisaForm({ total, onBack, onPaid }) {
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvc: '' })
  const [errors, setErrors] = useState({})
  const check = (key, value = card[key]) => setErrors((current) => ({ ...current, [key]: cardChecks[key](value) }))

  function submit(event) {
    event.preventDefault()
    const found = Object.fromEntries(FIELDS.map(({ key }) => [key, cardChecks[key](card[key])]))
    setErrors(found)
    const firstProblem = FIELDS.find(({ key }) => found[key])
    if (firstProblem) { document.getElementById(`visa-${firstProblem.key}`)?.focus(); return }
    onPaid(card.number.slice(-4))
  }

  const renderField = ({ key, label, autoComplete, placeholder, numeric }) => (
    <TextField key={key} id={`visa-${key}`} label={label} className={styles.field} value={card[key]} placeholder={placeholder}
      autoComplete={autoComplete} inputMode={numeric ? 'numeric' : undefined} error={errors[key] || ''}
      onChange={(event) => {
        const value = cardFormat[key](event.target.value)
        setCard({ ...card, [key]: value })
        if (errors[key]) check(key, value)
      }}
      onBlur={() => card[key] && check(key)} />
  )

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <h2 className={styles.title}>Pay via Visa</h2>
      <p className={styles.note}>Demo checkout: no real payment is taken yet.</p>
      {FIELDS.filter((field) => !field.half).map(renderField)}
      <div className={styles.pair}>{FIELDS.filter((field) => field.half).map(renderField)}</div>
      <div className={styles.actions}>
        <Button variant="green" onClick={onBack}>Back</Button>
        <Button type="submit">Continue · ${total}</Button>
      </div>
    </form>
  )
}
