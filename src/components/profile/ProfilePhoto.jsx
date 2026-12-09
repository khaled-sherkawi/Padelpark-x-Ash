// Round profile photo; clicking it uploads a new one (shrunk to 256px so it fits in browser storage)
import { useRef } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import Avatar from '../ui/Avatar.jsx'
import styles from './ProfilePhoto.module.css'

function shrinkImage(file, maxSize, done) {
  const reader = new FileReader()
  reader.onload = () => {
    const image = new Image()
    image.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.width * scale)
      canvas.height = Math.round(image.height * scale)
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
      done(canvas.toDataURL('image/jpeg', 0.85))
    }
    image.src = reader.result
  }
  reader.readAsDataURL(file)
}

export default function ProfilePhoto() {
  const { user, updateProfile } = useAuth()
  const showToast = useToast()
  const fileInput = useRef(null)

  function choosePhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { showToast('Please choose an image file'); return }
    shrinkImage(file, 256, (photo) => { updateProfile({ photo }); showToast('Profile photo updated') })
  }

  return (
    <>
      <button type="button" className={styles.photo} aria-label="Change profile photo" onClick={() => fileInput.current.click()}>
        <Avatar size={110} photo={user.photo} name={user.name} />
        <span className={styles.change}>Change photo</span>
      </button>
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={choosePhoto} />
    </>
  )
}
