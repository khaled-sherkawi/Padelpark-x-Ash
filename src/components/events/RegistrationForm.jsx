// Event registration form (Figma "Registration form"): 1. player details, 2. partner (doubles events only),
// 3. payment (paid events only), the rules checkbox and "Confirm Registration".
import { useState } from 'react'
import Dropdown from '../ui/Dropdown.jsx'
import { isEmail } from '../../utils/validation.js'
import styles from './RegistrationForm.module.css'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Pro']
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => ({ value: size, label: size }))

const digits = (value) => value.replace(/\D/g, '')

// "12031998" -> "12 / 03 / 1998" while typing
function formatBirth(value) {
  const d = digits(value).slice(0, 8)
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join(' / ')
}

function birthError(value) {
  if (!value) return 'Enter your date of birth'
  const [day, month, year] = value.split(' / ').map(Number)
  const date = new Date(year, month - 1, day)
  const valid = String(year).length === 4 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  if (!valid) return 'Use the format DD / MM / YYYY'
  const age = (Date.now() - date) / 31557600000
  if (age < 8 || age > 100) return 'Check the year of birth'
  return ''
}

const phoneError = (value, label = 'your') => (digits(value).length >= 8 ? '' : `Enter ${label} phone number`)

export function validate(form, event) {
  const errors = {
    name: form.name.trim().split(/\s+/).length >= 2 ? '' : 'Enter your first and last name',
    email: isEmail(form.email) ? '' : 'Enter a valid email',
    phone: phoneError(form.phone),
    birth: birthError(form.birth),
  }
  if (event.unit === 'team' && !form.findPartner) {
    errors.partnerName = form.partnerName.trim().split(/\s+/).length >= 2 ? '' : 'Enter your partner’s full name'
    errors.partnerPhone = phoneError(form.partnerPhone, 'your partner’s')
    errors.teamName = form.teamName.trim() ? '' : 'Choose a team name'
  }
  if (event.kit && !form.shirt) errors.shirt = 'Choose a shirt size'
  if (!form.agree) errors.agree = 'Please accept the event rules to continue'
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {children}
      {error && <span id={`${id}-error`} role="alert" className={styles.error}>{error}</span>}
    </div>
  )
}

export default function RegistrationForm({ event, form, setForm, errors, onSubmit, submitLabel, submitDisabled }) {
  const [touched, setTouched] = useState({})
  const team = event.unit === 'team'
  const paid = event.price > 0
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const shown = (key) => ((touched[key] || errors._submitted) ? errors[key] || '' : '')
  const blur = (key) => () => setTouched({ ...touched, [key]: true })

  const input = (key, placeholder, extra = {}) => (
    <input id={`reg-${key}`} className={`${styles.input} ${shown(key) ? styles.invalid : ''}`} value={form[key]} placeholder={placeholder}
      onChange={set(key)} onBlur={blur(key)} aria-invalid={Boolean(shown(key))} aria-describedby={shown(key) ? `reg-${key}-error` : undefined} {...extra} />
  )

  let step = 0
  const heading = (title, note) => (
    <div className={styles.heading}>
      <h2 className={styles.headingTitle}>{++step}. {title}</h2>
      <p className={styles.headingNote}>{note}</p>
    </div>
  )

  return (
    <form className={styles.form} noValidate onSubmit={(e) => { e.preventDefault(); onSubmit() }}>
      {heading('Player details', 'We use these to confirm your spot.')}
      <div className={styles.row}>
        <Field id="reg-name" label="Full name" error={shown('name')}>{input('name', 'e.g. Karim Haddad', { autoComplete: 'name' })}</Field>
        <Field id="reg-email" label="Email" error={shown('email')}>{input('email', 'you@email.com', { type: 'email', autoComplete: 'email' })}</Field>
      </div>
      <div className={styles.row}>
        <Field id="reg-phone" label="Phone number" error={shown('phone')}>{input('phone', '+961  81 000 000', { type: 'tel', autoComplete: 'tel' })}</Field>
        <Field id="reg-birth" label="Date of birth" error={shown('birth')}>
          {input('birth', 'DD / MM / YYYY', { inputMode: 'numeric', autoComplete: 'bday', onChange: (e) => setForm({ ...form, birth: formatBirth(e.target.value) }) })}
        </Field>
      </div>
      <div className={styles.level}>
        <span className={styles.label} id="reg-level">Your level</span>
        <div className={styles.chips} role="radiogroup" aria-labelledby="reg-level">
          {LEVELS.map((level) => (
            <button key={level} type="button" role="radio" aria-checked={form.level === level}
              className={`${styles.chip} ${form.level === level ? styles.chipOn : ''}`} onClick={() => setForm({ ...form, level })}>{level}</button>
          ))}
        </div>
      </div>

      {(team || event.kit) && <hr className={styles.divider} />}
      {(team || event.kit) && heading(team ? 'Your partner' : 'Welcome kit', team ? 'Doubles tournament: two players per team.' : 'Tell us your size for the welcome kit.')}
      {team && (
        <div className={`${styles.row} ${form.findPartner ? styles.muted : ''}`}>
          <Field id="reg-partnerName" label="Partner full name" error={shown('partnerName')}>{input('partnerName', 'e.g. Omar Saad', { disabled: form.findPartner })}</Field>
          <Field id="reg-partnerPhone" label="Partner phone" error={shown('partnerPhone')}>{input('partnerPhone', '+961  70 000 000', { type: 'tel', disabled: form.findPartner })}</Field>
        </div>
      )}
      {(team || event.kit) && (
        <div className={styles.row}>
          {team && <Field id="reg-teamName" label="Team name" error={shown('teamName')}>{input('teamName', 'e.g. Smash Brothers', { disabled: form.findPartner })}</Field>}
          {event.kit && (
            <Field id="reg-shirt" label="Shirt size (for the welcome kit)" error={shown('shirt')}>
              <Dropdown label="Shirt size" value={form.shirt} options={SIZES} onChange={(shirt) => { setForm({ ...form, shirt }); setTouched({ ...touched, shirt: true }) }}
                renderTrigger={({ selected }) => (
                  <span className={`${styles.input} ${styles.select} ${shown('shirt') ? styles.invalid : ''} ${selected ? '' : styles.placeholder}`}>
                    {selected ? selected.label : 'Select size'}
                  </span>
                )} />
            </Field>
          )}
        </div>
      )}
      {team && (
        <button type="button" className={styles.partner} role="switch" aria-checked={form.findPartner} onClick={() => setForm({ ...form, findPartner: !form.findPartner })}>
          <span className={`${styles.toggle} ${form.findPartner ? styles.toggleOn : ''}`}><span className={styles.knob} /></span>
          <span className={styles.partnerText}>
            <span className={styles.partnerTitle}>No partner? Find me one</span>
            <span className={styles.partnerNote}>We will match you with a player at your level before the event.</span>
          </span>
        </button>
      )}

      {paid && <hr className={styles.divider} />}
      {paid && heading('Payment', 'Choose how you would like to pay.')}
      {paid && (
        <div className={styles.payments} role="radiogroup" aria-label="Payment method">
          {[
            { value: 'visa', title: 'Pay via Visa', note: 'Secure online payment' },
            { value: 'door', title: 'At the Door', note: 'Pay cash at the front desk' },
          ].map((option) => (
            <button key={option.value} type="button" role="radio" aria-checked={form.payment === option.value}
              className={`${styles.option} ${form.payment === option.value ? styles.optionOn : ''}`} onClick={() => setForm({ ...form, payment: option.value })}>
              <span className={styles.radio}><span className={styles.radioDot} /></span>
              <span className={styles.optionText}>
                <span className={styles.optionTitle}>{option.title}</span>
                <span className={styles.optionNote}>{option.note}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      <div className={styles.termsWrap}>
        <label className={styles.terms}>
          <input type="checkbox" className={styles.checkbox} checked={form.agree} onChange={(e) => { setForm({ ...form, agree: e.target.checked }); setTouched({ ...touched, agree: true }) }} />
          <span className={styles.box} aria-hidden="true">
            <svg width="12" height="9" viewBox="0 0 12 9"><path d="M1.2 4.6l3 3L10.8 1" fill="none" stroke="#aed138" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          I agree to the event rules and the Padel Park cancellation policy.
        </label>
        {shown('agree') && <span role="alert" className={styles.error}>{errors.agree}</span>}
      </div>

      <button type="submit" className={styles.confirm} disabled={submitDisabled}>{submitLabel}</button>
    </form>
  )
}
