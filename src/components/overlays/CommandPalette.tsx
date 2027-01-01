import { useEffect, useState, type KeyboardEvent } from 'react'
import { Dialog } from '../Dialog'
import { matches } from '../certSearch'
import { goToSection, useUi } from '../../context/ui'
import { sectionNumber, sections } from '../../config/sections'
import { projects } from '../../data/projects'
import { certificates } from '../../data/certificates'
import { site } from '../../config/site'

interface Item { group: string; label: string; hint?: string; run: () => void }

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const { open, searchCertificates } = useUi()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const go = (id: string) => () => {
    onClose()
    setTimeout(() => goToSection(id), 0)
  }

  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const has = (text: string) => words.every((w) => text.toLowerCase().includes(w))

  const items: Item[] = [
    ...sections.filter((s) => has(`${s.label} section go`)).map((s) => ({ group: 'Sections', label: s.label, hint: sectionNumber(s.id), run: go(s.id) })),
    ...[
      { label: 'Contact me', words: 'contact message hire email', run: go('contact') },
      { label: 'Achievements', words: 'achievements skillrack hackathon', run: go('achievements') },
      { label: 'Education', words: 'education college school degree', run: go('education') },
      { label: 'View resume', words: 'resume cv download', run: () => open({ type: 'resume' }) },
      { label: 'Open terminal', words: 'terminal developer console', run: () => open({ type: 'terminal' }) },
      { label: 'Open LinkedIn profile', words: 'linkedin social', run: () => { window.open(site.linkedin, '_blank', 'noopener,noreferrer'); onClose() } },
    ].filter((a) => has(`${a.label} ${a.words}`)).map((a) => ({ group: 'Actions', label: a.label, run: a.run })),
    ...projects.filter((p) => has(`${p.name} ${p.subtitle ?? ''} ${p.stack.join(' ')} project`)).map((p) => ({ group: 'Projects', label: p.name, hint: p.stack[0], run: go(`project-${p.id}`) })),
    ...(words.length
      ? certificates.filter((c) => matches(c, q)).slice(0, 6).map((c) => ({
          group: 'Certifications', label: c.title, hint: c.issuer,
          run: () => open({ type: 'certificate', id: c.id }),
        }))
      : []),
    ...(words.length && certificates.some((c) => matches(c, q))
      ? [{ group: 'Certifications', label: `Show all matches for “${q.trim()}”`, run: () => { onClose(); searchCertificates(q.trim()) } }]
      : []),
  ]
  const current = Math.min(sel, Math.max(0, items.length - 1))

  useEffect(() => {
    document.getElementById(`cmd-${current}`)?.scrollIntoView({ block: 'nearest' })
  }, [current, q])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (items.length) setSel((current + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      items[current]?.run()
    } else if (e.key === 'Escape') {
      // A search field would otherwise use the first Escape just to clear itself.
      e.preventDefault()
      onClose()
    }
  }

  return (
    <Dialog label="Command palette" title="Search the portfolio" onClose={onClose} className="dialog--palette">
      <input
        className="palette__input" data-autofocus type="search" role="combobox" aria-expanded="true" aria-controls="cmd-list"
        aria-activedescendant={items.length ? `cmd-${current}` : undefined} aria-label="Search sections, projects and certifications"
        placeholder="Jump to a section, project or certification…" value={q} onKeyDown={onKey} autoComplete="off"
        onChange={(e) => { setQ(e.target.value); setSel(0) }}
      />
      <ul className="palette__list" id="cmd-list" role="listbox" aria-label="Results">
        {items.map((it, i) => (
          <li key={it.group + it.label} role="presentation">
            {it.group !== items[i - 1]?.group && <p className="mono palette__group" aria-hidden="true">{it.group}</p>}
            <div id={`cmd-${i}`} role="option" aria-selected={i === current} className="palette__item" onClick={it.run} onPointerMove={() => setSel(i)}>
              <span>{it.label}</span>
              {it.hint && <span className="mono">{it.hint}</span>}
            </div>
          </li>
        ))}
      </ul>
      {!items.length && <p className="palette__empty" role="status">No results.</p>}
      <p className="mono palette__keys" aria-hidden="true">↑ ↓ to move · Enter to open · Esc to close</p>
    </Dialog>
  )
}
