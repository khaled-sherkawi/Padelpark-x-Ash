// Top of Profile: photo, name, personal details, password and the stamp card.
// Signed out, it invites the visitor to log in instead.
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { useMemberStats } from '../../hooks/useMemberStats.js'
import { useToast } from '../../hooks/useToast.js'
import Button from '../ui/Button.jsx'
import PasswordBox from './PasswordBox.jsx'
import PersonalDetails from './PersonalDetails.jsx'
import ProfilePhoto from './ProfilePhoto.jsx'
import StampCard from './StampCard.jsx'
import styles from './AccountPanel.module.css'

export default function AccountPanel() {
  const { user, signOut } = useAuth()
  const { stamps } = useMemberStats()
  const showToast = useToast()
  const navigate = useNavigate()

  function logOut() {
    signOut()
    showToast('You’re logged out. See you on the court!')
    navigate('/')
  }

  return (
    <section className={styles.panel}>
      {user ? (
        <div className={styles.account}>
          <div className={styles.identity}>
            <ProfilePhoto />
            <div className={styles.nameBlock}>
              <h1 className={styles.name}>{user.name}</h1>
              <p className={styles.contact}><span>{user.email}</span>{user.phone && <span className={styles.phone}>{user.phone}</span>}</p>
            </div>
          </div>
          <PersonalDetails />
          <PasswordBox />
          <Button variant="outline" size="small" className={styles.logOut} onClick={logOut}>Log out</Button>
        </div>
      ) : (
        <div className={styles.guest}>
          <h1 className={styles.guestTitle}>Your profile</h1>
          <p className={styles.guestText}>Log in to see your details, collect stamps, track your bookings and manage your membership.</p>
          <div className={styles.guestActions}>
            <Button to="/login">Log in</Button>
            <Button to="/signup" variant="outline">Create an account</Button>
          </div>
        </div>
      )}
      <div className={styles.stamps}>
        <StampCard stamps={user ? stamps : 0} />
        <p className={styles.stampNote}>
          {user ? `${stamps}/8 stamps · ` : 'Each court booking earns a stamp. '}Collect 8 stamps & enjoy your next sip for <span>FREE!</span>
        </p>
      </div>
    </section>
  )
}
