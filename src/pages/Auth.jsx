import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { asset, fontStyle } from '../Frame.jsx'
import { Nav, Footer, AUTH_NAV } from '../Chrome.jsx'
import { useCart } from '../cart.jsx'

const GREEN = '#014d3c'
const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
const txt = (f, z, color) => ({ ...fontStyle(f, z), color, lineHeight: 'normal', margin: 0 })

function Field({ box, name, type = 'text', placeholder, value, onChange, autoComplete }) {
  const [x, y, w, h] = box
  return (
    <label style={abs(x, y, w, h)} className="pp-field">
      <span className="sr-only">{placeholder}</span>
      <input name={name} type={type} placeholder={placeholder} value={value} autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...abs(0, 0, w, h), borderRadius: 36.4, background: GREEN, border: 0, padding: '0 43px', boxSizing: 'border-box', ...txt('Poppins|Regular', 24, '#ffffff'), outline: 'none' }} />
    </label>
  )
}

function Social({ y, imgId, imgX, textX, label, onClick }) {
  return (
    <button type="button" onClick={onClick} className="pp-hit pp-social"
      style={{ ...abs(419, y, 602, 69), background: '#ffffff', borderRadius: 121.4, border: 0, padding: 0, cursor: 'pointer', boxShadow: `inset 0 0 0 2.43px ${GREEN}` }}>
      <img src={asset(imgId)} alt="" style={abs(imgX - 419, 13.6, 62.17, 41.46)} />
      <span style={{ position: 'absolute', left: textX - 419, top: 16, whiteSpace: 'pre', ...txt('Poppins|Regular', 24, '#000000') }}>{label}</span>
    </button>
  )
}

function Shell({ height, footerTop, title, subtitle, subX, subW, children }) {
  return (
    <div className="pp-frame" style={{ width: 1440, height, background: '#ffffff' }}>
      <div style={{ ...abs(-13, 0, 1452, 2827), background: '#f3efe6' }} />
      <Footer top={footerTop} underline />
      <h1 style={{ ...abs(342, 137, 725, 72), textAlign: 'center', ...txt('Poppins|SemiBold', 48, GREEN) }}>{title}</h1>
      <p style={{ ...abs(subX, 193, subW, 36), textAlign: 'center', whiteSpace: 'pre', ...txt('Poppins|Regular', 24, GREEN) }}>{subtitle}</p>
      {children}
      <Nav {...AUTH_NAV} button="Sign Up" />
    </div>
  )
}

function Divider({ y }) {
  return (
    <>
      <span style={{ position: 'absolute', left: 713, top: y, ...txt('Poppins|Regular', 24, GREEN) }}>or</span>
      <span style={{ ...abs(291, y + 27, 397, 2), background: GREEN }} />
      <span style={{ ...abs(761, y + 27, 387, 2), background: GREEN }} />
    </>
  )
}

const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

export function SignUp() {
  const nav = useNavigate()
  const { toast } = useCart()
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' })
  const [err, setErr] = useState('')
  const set = (k) => (v) => { setF({ ...f, [k]: v }); setErr('') }
  const submit = (e) => {
    e.preventDefault()
    if (!f.name.trim()) return setErr('Please enter your full name.')
    if (!emailOk(f.email)) return setErr('Please enter a valid email address.')
    if (f.password.length < 6) return setErr('Password must be at least 6 characters.')
    if (f.password !== f.confirm) return setErr('Passwords do not match.')
    try {
      const users = JSON.parse(localStorage.getItem('pp-users') || '{}')
      if (users[f.email.toLowerCase()]) return setErr('An account with this email already exists.')
      users[f.email.toLowerCase()] = { name: f.name.trim(), password: f.password }
      localStorage.setItem('pp-users', JSON.stringify(users))
      localStorage.setItem('pp-session', JSON.stringify({ name: f.name.trim(), email: f.email }))
    } catch { /* storage unavailable */ }
    toast(`Welcome to Padel Park × Ash, ${f.name.trim().split(' ')[0]}!`)
    nav('/')
  }
  return (
    <Shell height={1464} footerTop={1039} title="Create Your Account" subtitle="Sign up to get started" subX={576.07} subW={259}>
      <form onSubmit={submit} noValidate>
        <Field box={[416, 258, 607, 58]} name="name" placeholder="Full Name" value={f.name} onChange={set('name')} autoComplete="name" />
        <Field box={[416, 337, 607, 57]} name="email" type="email" placeholder="Email" value={f.email} onChange={set('email')} autoComplete="email" />
        <Field box={[416, 416, 607, 56]} name="password" type="password" placeholder="Password" value={f.password} onChange={set('password')} autoComplete="new-password" />
        <Field box={[416, 494, 607, 55]} name="confirm" type="password" placeholder="Confirm Password" value={f.confirm} onChange={set('confirm')} autoComplete="new-password" />
        {err && <p role="alert" className="pp-error" style={{ ...abs(416, 556, 607, 24) }}>{err}</p>}
        <button type="submit" className="pp-hit pp-btn" style={{ ...abs(581, 588, 278.21, 62), background: '#aed138', borderRadius: 156.69, border: 0, padding: 0, cursor: 'pointer' }}>
          <span style={{ position: 'absolute', left: 37.6, top: 12, whiteSpace: 'pre', ...txt('Poppins|Bold', 25.07, GREEN) }}>Create Account</span>
        </button>
      </form>
      <Divider y={662} />
      <Social y={740} imgId="415:1166" imgX={554} textX={627.16} label="Continue with Google" onClick={() => toast('Google sign-in is not connected yet')} />
      <Social y={830} imgId="415:1167" imgX={561} textX={634.16} label="Continue with Apple" onClick={() => toast('Apple sign-in is not connected yet')} />
      <p style={{ ...abs(501, 911, 318, 49), textAlign: 'center', whiteSpace: 'pre', ...txt('Poppins|Regular', 24, GREEN) }}>{'Already have an account? '}</p>
      <Link to="/login" className="pp-hit" style={{ ...abs(781, 911, 157.86, 48.57), textAlign: 'center', textDecoration: 'underline', ...txt('Poppins|Bold', 24, GREEN) }}>Log In</Link>
    </Shell>
  )
}

export function LogIn() {
  const nav = useNavigate()
  const { toast } = useCart()
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const set = (k) => (v) => { setF({ ...f, [k]: v }); setErr('') }
  const submit = (e) => {
    e.preventDefault()
    if (!emailOk(f.email)) return setErr('Please enter a valid email address.')
    if (!f.password) return setErr('Please enter your password.')
    let user
    try { user = JSON.parse(localStorage.getItem('pp-users') || '{}')[f.email.toLowerCase()] } catch { /* storage unavailable */ }
    if (!user || user.password !== f.password) return setErr('Email or password is incorrect.')
    try { localStorage.setItem('pp-session', JSON.stringify({ name: user.name, email: f.email })) } catch { /* storage unavailable */ }
    toast(`Welcome back, ${user.name.split(' ')[0]}!`)
    nav('/')
  }
  return (
    <Shell height={1397} footerTop={969} title="Welcome Back" subtitle="Log in to continue" subX={599.1} subW={212}>
      <form onSubmit={submit} noValidate>
        <Field box={[416, 290, 607, 57]} name="email" type="email" placeholder="Email" value={f.email} onChange={set('email')} autoComplete="email" />
        <Field box={[416, 369, 607, 56]} name="password" type="password" placeholder="Password" value={f.password} onChange={set('password')} autoComplete="current-password" />
        {err && <p role="alert" className="pp-error" style={{ ...abs(416, 436, 607, 24) }}>{err}</p>}
        <button type="submit" className="pp-hit pp-btn" style={{ ...abs(647, 475, 145.2, 62), background: '#aed138', borderRadius: 156.69, border: 0, padding: 0, cursor: 'pointer' }}>
          <span style={{ position: 'absolute', left: 37.6, top: 12, whiteSpace: 'pre', ...txt('Poppins|Bold', 25.07, GREEN) }}>Login</span>
        </button>
      </form>
      <Divider y={559} />
      <Social y={637} imgId="418:690" imgX={554} textX={627.2} label="Continue with Google" onClick={() => toast('Google sign-in is not connected yet')} />
      <Social y={727} imgId="418:695" imgX={561} textX={634.2} label="Continue with Apple" onClick={() => toast('Apple sign-in is not connected yet')} />
      <p style={{ ...abs(501, 808, 318, 49), textAlign: 'center', whiteSpace: 'pre', ...txt('Poppins|Regular', 24, GREEN) }}>{'Don’t have an account? '}</p>
      <Link to="/signup" className="pp-hit" style={{ ...abs(783, 808, 157.9, 48.6), textAlign: 'center', textDecoration: 'underline', ...txt('Poppins|Bold', 24, GREEN) }}>Register</Link>
    </Shell>
  )
}
