// One summary card for every checkout (courts and drinks): title, download-receipt button, rows, total and actions.
// `summary` comes from bookingSummary() or orderSummary(); `children` adds extra content above the rows.
import Modal from './Modal.jsx'
import { downloadReceipt } from '../lib/receipt.js'
import { Button, IconButton, DownloadIcon } from './ui.jsx'
import { GREEN, LIME, txt } from '../lib/theme.js'

export function SummaryRows({ rows }) {
  return rows.map(([k, v]) => (
    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, padding: '11px 0', borderTop: '1px solid rgba(1,77,60,0.15)' }}>
      <span style={txt('Poppins|Medium', 17)}>{k}</span><span style={{ ...txt('Poppins|Bold', 17), textAlign: 'right' }}>{v}</span>
    </div>
  ))
}

export default function SummaryModal({ open, summary, intro, children, onClose, onBack, backLabel = 'Back', onConfirm, confirmLabel, canConfirm = true }) {
  return (
    <Modal open={open} w={560} label={summary?.title} onClose={onClose}>
      {summary && (
        <div style={{ position: 'relative', background: '#ffffff', borderRadius: 20, padding: '30px 40px', boxSizing: 'border-box', maxHeight: 'calc(100vh - 40px)', overflowY: 'auto' }}>
          <p style={txt('Bebas Neue|Regular', 44)}>{summary.title}</p>
          {canConfirm && <IconButton label="Download receipt" onClick={() => downloadReceipt(summary)} style={{ position: 'absolute', right: 34, top: 30 }}><DownloadIcon /></IconButton>}
          <p style={{ ...txt('Poppins|Medium', 14, 'rgba(1,77,60,0.7)'), marginBottom: 14 }}>{intro}</p>
          {children}
          <SummaryRows rows={summary.rows} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', marginTop: 8, borderRadius: 14, background: GREEN }}>
            <span style={txt('Poppins|Bold', 20, '#ffffff')}>Total</span><span style={txt('Poppins|Bold', 24, LIME)}>{summary.total}</span>
          </div>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', marginTop: 22 }}>
            <Button variant="green" onClick={onBack || onClose}>{backLabel}</Button>
            {canConfirm && <Button onClick={onConfirm}>{confirmLabel}</Button>}
          </div>
        </div>
      )}
    </Modal>
  )
}
