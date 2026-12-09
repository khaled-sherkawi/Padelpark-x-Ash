// Log In: sign in with email and password, then go to the homepage
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthField from '../components/auth/AuthField.jsx'
import AuthLayout from '../components/auth/AuthLayout.jsx'
import formStyles from '../components/auth/AuthForm.module.css'
import TextLink from '../components/ui/TextLink.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useToast } from '../hooks/useToast.js'
import { getSession, requestPasswordReset } from '../services/accountService.js'
import { firstName } from '../utils/names.js'
import { isEmail } from '../utils/validation.js'

export default function LogInPage() {
  const { signIn } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const update = (key) => (value) => { setForm({ ...form, [key]: value }); setError('') }

  function submit(event) {
    event.preventDefault()
    if (!isEmail(form.email)) { setError('Please enter a valid email address.'); return }
    if (!form.password) { setError('Please enter your password.'); return }
    const problem = signIn(form.email, form.password)
    if (problem) { setError(problem); return }
    showToast(`Welcome back, ${firstName(getSession().name)}!`)
    navigate('/')
  }

  function forgotPassword() {
    showToast(isEmail(form.email) ? requestPasswordReset(form.email) : 'Enter your email above, then tap Forgot password? again')
  }

  return (
    <AuthLayout mode="login" title="Welcome Back" subtitle="Log in to continue"
      switchText="Don’t have an account?" switchLabel="Register" switchTo="/signup">
      <form className={formStyles.login} onSubmit={submit} noValidate>
        <div className={formStyles.fields}>
          <AuthField label="Email" name="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" />
          <AuthField label="Password" name="password" type="password" value={form.password} onChange={update('password')} autoComplete="current-password" />
        </div>
        <div className={formStyles.messageRow}>
          {error && <p role="alert" className={formStyles.error}>{error}</p>}
          <TextLink className={formStyles.forgot} onClick={forgotPassword}>Forgot password?</TextLink>
        </div>
        <button type="submit" className={formStyles.submit}>Login</button>
      </form>
    </AuthLayout>
  )
}
