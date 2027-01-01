import { Dialog } from '../Dialog'
import { projects } from '../../data/projects'

export default function ProjectDetails({ id, onClose }: { id: string; onClose: () => void }) {
  const p = projects.find((x) => x.id === id)
  if (!p) return null
  return (
    <Dialog title={p.name} label={`${p.name}: case study`} onClose={onClose}>
      <div className="details">
        <div className="details__wide"><h3>Problem</h3><p className="details__lead">{p.problem}</p></div>
        <div className="details__wide"><h3>Solution</h3><p>{p.summary}</p></div>
        <div><h3>My contribution</h3><ul>{p.contributions.map((f) => <li key={f}>{f}</li>)}</ul></div>
        <div><h3>Key features</h3><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
        <div className="details__wide">
          <h3>Architecture</h3>
          <ol className="arch">{p.architecture.map((a) => <li key={a.layer}><span>{a.layer}</span><strong>{a.name}</strong><small>{a.detail}</small></li>)}</ol>
        </div>
        <div><h3>Technology</h3><p>{p.stack.join(', ')}</p></div>
        <div><h3>Engineering notes</h3><ul>{p.highlights.map((f) => <li key={f}>{f}</li>)}</ul></div>
      </div>
    </Dialog>
  )
}
