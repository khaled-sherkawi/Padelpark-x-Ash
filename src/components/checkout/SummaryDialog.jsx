// One summary card for every checkout (court bookings and drinks orders):
// title, download-receipt button, extra content, the rows, the total and the two actions.
// `summary` = { title, receiptHeading, number, rows: [[label, value]], total, note, createdAt }
import Button from '../ui/Button.jsx'
import IconButton from '../ui/IconButton.jsx'
import { DownloadIcon } from '../ui/Icons.jsx'
import Modal from '../ui/Modal.jsx'
import { downloadReceipt } from '../../services/receiptService.js'
import styles from './SummaryDialog.module.css'

export function SummaryRows({ rows }) {
  return rows.map(([label, value]) => (
    <div key={label} className={styles.row}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  ))
}

export default function SummaryDialog({ open, summary, intro, children, onClose, onBack, backLabel = 'Back', onConfirm, confirmLabel, canConfirm = true }) {
  if (!summary) return null
  return (
    <Modal open={open} label={summary.title} onClose={onClose}>
      <div className={styles.card}>
        <h2 className={styles.title}>{summary.title}</h2>
        {canConfirm && (
          <IconButton label="Download receipt" className={styles.download} onClick={() => downloadReceipt(summary)}>
            <DownloadIcon />
          </IconButton>
        )}
        <p className={styles.intro}>{intro}</p>
        {children}
        <SummaryRows rows={summary.rows} />
        <div className={styles.total}>
          <span>Total</span>
          <strong>{summary.total}</strong>
        </div>
        <div className={styles.actions}>
          <Button variant="green" onClick={onBack || onClose}>{backLabel}</Button>
          {canConfirm && <Button onClick={onConfirm}>{confirmLabel}</Button>}
        </div>
      </div>
    </Modal>
  )
}
