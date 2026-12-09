// Password: hidden dots with "Update password", which opens the change form.
// "Forgot password?" only shows while the form is closed.
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import { requestPasswordReset } from '../../services/accountService.js'
import Button from '../ui/Button.jsx'
import TextLink from '../ui/TextLink.jsx'
import styles from './AccountForms.module.css'

const EMPTY = { current: '', next: '', confirm: '' }

export default function PasswordBox() {
  const { user, changePassword } = useAuth()
  const showToast = useToast()
  const [isOpen, setOpen] = useState(false)
  const [passwords, setPasswords] = useState(EMPTY)
  const close = () => { setOpen(false); setPasswords(EMPTY) }
  const update = (key) => (event) => setPasswords({ ...passwords, [key]: event.target.value })

  function save(event) {
    event.preventDefault()
    if (passwords.next !== passwords.confirm) { showToast('New passwords do not match'); return }
    const problem = changePassword(passwords.current, passwords.next)
    if (problem) { showToast(problem); return }
    close()
    showToast('Password changed')
  }

  return (
    <form className={styles.password} onSubmit={save} noValidate>
      <h2>Password</h2>
      {isOpen ? (
        <>
          <div className={styles.trio}>
            <input className={styles.input} aria-label="Current password" type="password" placeholder="Current" value={passwords.current} onChange={update('current')} autoComplete="current-password" autoFocus />
            <input className={styles.input} aria-label="New password" type="password" placeholder="New" value={passwords.next} onChange={update('next')} autoComplete="new-password" />
            <input className={styles.input} aria-label="Confirm new password" type="password" placeholder="Confirm" value={passwords.confirm} onChange={update('confirm')} autoComplete="new-password" />
          </div>
          <div className={styles.actions}>
            <Button size="small" variant="green" type="submit">Save new password</Button>
            <Button size="small" variant="outline" onClick={close}>Cancel</Button>
          </div>
        </>
      ) : (
        <>
          <div className={styles.hiddenRow}>
            <input className={`${styles.input} ${styles.dots}`} aria-label="Password (hidden)" type="password" value="password" readOnly tabIndex={-1} />
            <Button size="small" variant="green" onClick={() => setOpen(true)}>Update password</Button>
          </div>
          <TextLink className={styles.forgot} onClick={() => showToast(requestPasswordReset(user.email))}>Forgot password?</TextLink>
        </>
      )}
    </form>
  )
}
