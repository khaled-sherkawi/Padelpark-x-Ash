// Sign Up: create an account, then go to the homepage signed in
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthField from '../components/auth/AuthField.jsx'
import AuthLayout from '../components/auth/AuthLayout.jsx'
import formStyles from '../components/auth/AuthForm.module.css'
import { useAuth } from '../hooks/useAuth.js'
import { useToast } from '../hooks/useToast.js'
import { firstName } from '../utils/names.js'
import { isEmail } from '../utils/validation.js'

function findProblem({ name, email, password, confirm }) {
  if (!name.trim()) return 'Please enter your full name.'
  if (!isEmail(email)) return 'Please enter a valid email address.'
  if (password.length < 6) return 'Password must be at least 6 characters.'
  if (password !== confirm) return 'Passwords do not match.'
  return ''
}

export default function SignUpPage() {
  const { signUp } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const update = (key) => (value) => { setForm({ ...form, [key]: value }); setError('') }

  function submit(event) {
    event.preventDefault()
    const problem = findProblem(form) || signUp({ name: form.name.trim(), email: form.email, password: form.password })
    if (problem) { setError(problem); return }
    showToast(`Welcome to Padel Park × Ash, ${firstName(form.name)}!`)
    navigate('/')
  }

  return (
    <AuthLayout mode="signup" title="Create Your Account" subtitle="Sign up to get started"
      switchText="Already have an account?" switchLabel="Log In" switchTo="/login">
      <form onSubmit={submit} noValidate>
        <div className={formStyles.fields}>
          <AuthField label="Full Name" name="name" value={form.name} onChange={update('name')} autoComplete="name" />
          <AuthField label="Email" name="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" />
          <AuthField label="Password" name="password" type="password" value={form.password} onChange={update('password')} autoComplete="new-password" />
          <AuthField label="Confirm Password" name="confirm" type="password" value={form.confirm} onChange={update('confirm')} autoComplete="new-password" />
        </div>
        <div className={formStyles.messageRow}>{error && <p role="alert" className={formStyles.error}>{error}</p>}</div>
        <button type="submit" className={formStyles.submit}>Create Account</button>
      </form>
    </AuthLayout>
  )
}
