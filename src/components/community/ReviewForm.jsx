// "Review us" form. Signed-in members see their name, email and photo filled in and locked,
// and keep one review per business: if they already reviewed this one it loads here to edit.
import { useEffect, useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import { findMemberReview, saveReview } from '../../services/reviewService.js'
import { shortName } from '../../utils/names.js'
import { isEmail } from '../../utils/validation.js'
import Avatar from '../ui/Avatar.jsx'
import Button from '../ui/Button.jsx'
import StarRating from './StarRating.jsx'
import styles from './ReviewForm.module.css'

const EMPTY = { name: '', email: '', text: '' }

function findProblem({ name, email, text }, stars) {
  if (!name.trim()) return 'Please enter your name'
  if (!isEmail(email)) return 'Please enter a valid email'
  if (!stars) return 'Please choose a rating'
  if (text.trim().length < 10) return 'Please write a few more words in your review'
  return ''
}

export default function ReviewForm({ place, onSaved }) {
  const { user } = useAuth()
  const showToast = useToast()
  const existing = user ? findMemberReview(place, user.email) : undefined
  const [typed, setTyped] = useState(EMPTY)
  const [stars, setStars] = useState(0)
  const fields = user ? { ...typed, name: user.name, email: user.email } : typed

  // load the member's review for this business (or clear the form) when the tab or account changes
  useEffect(() => {
    setTyped((current) => ({ ...current, text: existing?.text || '' }))
    setStars(existing?.stars || 0)
  }, [place, user?.email, existing?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  function submit(event) {
    event.preventDefault()
    const problem = findProblem(fields, stars)
    if (problem) { showToast(problem); return }
    saveReview(place, {
      id: `r${Date.now()}`,
      name: shortName(fields.name),
      text: fields.text.trim(),
      stars,
      mine: true,
      owner: user?.email,
      photo: user ? user.photo : undefined,
    })
    if (!user) { setTyped(EMPTY); setStars(0) }
    onSaved(place, Boolean(existing))
  }

  const update = (key) => (event) => setTyped({ ...typed, [key]: event.target.value })

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.card}>
        <div className={styles.topRow}>
          <div className={styles.identity}>
            <label className={styles.inline}>
              <span>Name:</span>
              <input value={fields.name} onChange={update('name')} autoComplete="name" readOnly={Boolean(user)} />
            </label>
            <label className={styles.inline}>
              <span>Email:</span>
              <input type="email" value={fields.email} onChange={update('email')} autoComplete="email" readOnly={Boolean(user)} />
            </label>
          </div>
          <div className={styles.ratingArea}>
            <div className={styles.rating}>
              <span>Rating:</span>
              <StarRating value={stars} onChange={setStars} />
            </div>
            {user && (
              <p className={styles.member}>
                <Avatar size={38} photo={user.photo} name={user.name} />
                {existing ? 'Editing your review as' : 'Reviewing as'} {shortName(fields.name)}
              </p>
            )}
          </div>
        </div>
        <label className={styles.review}>
          <span>Review:</span>
          <textarea value={fields.text} onChange={update('text')} />
        </label>
      </div>
      <Button type="submit" variant="green" className={styles.submit}>{existing ? 'Update Review' : 'Submit Review'}</Button>
    </form>
  )
}
