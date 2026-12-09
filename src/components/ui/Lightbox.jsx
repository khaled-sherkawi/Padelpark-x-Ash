// A photo shown large over the page. fit "cover" fills a rounded frame; "contain" shows the whole picture.
import Modal from './Modal.jsx'
import IconButton from './IconButton.jsx'
import { CloseIcon } from './Icons.jsx'
import styles from './Lightbox.module.css'

export default function Lightbox({ photo, onClose, fit = 'cover' }) {
  return (
    <Modal open={Boolean(photo)} label={photo?.alt} onClose={onClose} width={560}>
      {photo && (
        <figure className={`${styles.lightbox} ${styles[fit]}`}>
          <img src={photo.src} alt={photo.alt} />
          <IconButton label="Close" variant="white" size={42} className={styles.close} onClick={onClose}><CloseIcon /></IconButton>
        </figure>
      )}
    </Modal>
  )
}
