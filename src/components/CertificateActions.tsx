import { ExternalLink, FileText, ShieldCheck } from 'lucide-react'
import type { Certificate } from '../data/certificates'

export function CertificateActions({ c }: { c: Certificate }) {
  return (
    <div className="cert__actions">
      {c.verifyUrl ? (
        <a className="btn btn--small btn--primary" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
          <ShieldCheck size={14} aria-hidden="true" /> Verify credential <ExternalLink size={12} aria-hidden="true" />
          <span className="sr-only"> for {c.title} (opens in a new tab)</span>
        </a>
      ) : (
        <span className="cert__noverify">No online verification link available</span>
      )}
      <a className="btn btn--small btn--ghost" href={c.file} target="_blank" rel="noopener noreferrer">
        <FileText size={14} aria-hidden="true" /> Original<span className="sr-only"> certificate for {c.title} (opens in a new tab)</span>
      </a>
    </div>
  )
}
