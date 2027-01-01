import { Dialog } from '../Dialog'
import { CertificateActions } from '../CertificateActions'
import { certificates } from '../../data/certificates'

export default function CertificateViewer({ id, onClose }: { id: string; onClose: () => void }) {
  const c = certificates.find((x) => x.id === id)
  if (!c) return null
  return (
    <Dialog title={c.title} label={`Certificate preview: ${c.title}`} onClose={onClose} className="dialog--doc">
      <p className="mono dialog__meta">
        {c.issuer}{c.date ? ` · ${c.date}` : ''}{c.credentialId ? ` · ${c.idLabel}: ${c.credentialId}` : ''}
      </p>
      <div className="doc doc--cert" tabIndex={0} aria-label="Certificate image">
        <img src={`/certificates/large/${c.id}.webp`} alt={`Certificate “${c.title}” issued by ${c.issuer}`} />
      </div>
      <CertificateActions c={c} />
    </Dialog>
  )
}
