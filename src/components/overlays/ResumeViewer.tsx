import { useState } from 'react'
import { Download, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react'
import { Dialog } from '../Dialog'
import { site } from '../../config/site'

export default function ResumeViewer({ onClose }: { onClose: () => void }) {
  const [zoom, setZoom] = useState(false)
  return (
    <Dialog title="Resume" label="Resume preview" onClose={onClose} className="dialog--doc">
      <div className="dialog__tools">
        <a data-autofocus className="btn btn--small btn--primary" href={site.resume} download={site.resumeFileName}><Download size={15} aria-hidden="true" /> Download PDF</a>
        <a className="btn btn--small btn--ghost" href={site.resume} target="_blank" rel="noopener noreferrer">
          Open PDF <ExternalLink size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" className="btn btn--small btn--ghost" aria-pressed={zoom} onClick={() => setZoom((z) => !z)}>
          {zoom ? <ZoomOut size={15} aria-hidden="true" /> : <ZoomIn size={15} aria-hidden="true" />} {zoom ? 'Fit width' : 'Zoom in'}
        </button>
      </div>
      <div className={`doc${zoom ? ' doc--zoom' : ''}`} tabIndex={0} aria-label="Resume pages">
        {site.resumePages.map((src, i) => (
          <img key={src} src={src} alt={`Resume of ${site.name}, page ${i + 1}. A text version is available in the PDF.`} />
        ))}
      </div>
    </Dialog>
  )
}
