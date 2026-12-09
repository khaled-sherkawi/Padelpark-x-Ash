// Name and phone: shown as text, or as a form after "Edit"
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import Button from '../ui/Button.jsx'
import styles from './AccountForms.module.css'

export default function PersonalDetails() {
  const { user, updateProfile } = useAuth()
  const showToast = useToast()
  const [isEditing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ name: '', phone: '' })

  function startEditing() {
    setDraft({ name: user.name || '', phone: user.phone || '' })
    setEditing(true)
  }

  function save(event) {
    event.preventDefault()
    if (!draft.name.trim()) { showToast('Please enter your name'); return }
    if (draft.phone && !/^\+?[\d\s-]{7,16}$/.test(draft.phone)) { showToast('Please enter a valid phone number'); return }
    updateProfile({ name: draft.name.trim(), phone: draft.phone.trim() })
    setEditing(false)
    showToast('Your details are saved')
  }

  return (
    <form className={styles.details} onSubmit={save} noValidate>
      <div className={styles.heading}>
        <h2>Personal details</h2>
        {!isEditing && <Button size="small" variant="green" onClick={startEditing} aria-label="Edit personal details">Edit</Button>}
      </div>
      {isEditing ? (
        <>
          <div className={styles.pair}>
            <label className={styles.label}>Full name
              <input className={styles.input} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} autoComplete="name" autoFocus />
            </label>
            <label className={styles.label}>Phone number
              <input className={styles.input} type="tel" placeholder="+961 ..." value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} autoComplete="tel" />
            </label>
          </div>
          <div className={styles.actions}>
            <Button size="small" type="submit">Save details</Button>
            <Button size="small" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </>
      ) : (
        <dl className={styles.facts}>
          <div><dt>Full name</dt><dd>{user.name}</dd></div>
          <div><dt>Phone number</dt><dd>{user.phone || 'Not added yet'}</dd></div>
          <div className={styles.wide}><dt>Email</dt><dd>{user.email}</dd></div>
        </dl>
      )}
    </form>
  )
}
