import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, Search, ShieldCheck, X } from 'lucide-react'
import { Section } from '../components/Section'
import { CertificateActions } from '../components/CertificateActions'
import { matches } from '../components/certSearch'
import { useUi } from '../context/ui'
import { categories, certificates, type CategoryId, type Certificate } from '../data/certificates'

const PAGE = 8
const verifiable = certificates.filter((c) => c.verifyUrl).length

function Details({ c }: { c: Certificate }) {
  return (
    <div className="cert__details">
      <dl>
        <dt>Issuer</dt><dd>{c.issuer}</dd>
        <dt>Completed</dt><dd>{c.date ?? 'Not available'}</dd>
        <dt>{c.idLabel ?? 'Credential ID'}</dt><dd>{c.credentialId ?? 'Not available'}</dd>
      </dl>
      {c.note && <p>{c.note}</p>}
      <CertificateActions c={c} />
    </div>
  )
}

function Thumb({ c }: { c: Certificate }) {
  const { open } = useUi()
  return (
    <button type="button" className="cert__thumb" onClick={() => open({ type: 'certificate', id: c.id })} aria-label={`Preview certificate: ${c.title}`}>
      <img src={`/certificates/large/${c.id}.webp`} alt="" loading="lazy" decoding="async" />
    </button>
  )
}

/** One compact line. On narrow screens it opens in place; on wide screens it fills the side panel. */
function Row({ c, index, selected, expanded, onSelect }: { c: Certificate; index: number; selected: boolean; expanded: boolean; onSelect: () => void }) {
  return (
    <li className={`cert rise${selected ? ' is-selected' : ''}`} style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}>
      <button type="button" className="cert__row" aria-pressed={selected} onClick={onSelect}>
        <span className="cert__title">{c.title}</span>
        <span className="mono cert__issuer">{c.issuer} · {c.date ?? 'Date not available'}</span>
        {c.verifyUrl && <ShieldCheck size={16} aria-label="Verifiable online" />}
      </button>
      {expanded && (
        <div className="fade-in cert__inline">
          <Thumb c={c} />
          <Details c={c} />
        </div>
      )}
    </li>
  )
}

export function Certifications() {
  const { certQuery } = useUi()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [limit, setLimit] = useState(0) // 0 = collapsed
  const [picked, setPicked] = useState<string | null>(null)

  // A search requested from the command palette.
  useEffect(() => {
    if (!certQuery.nonce) return
    setQuery(certQuery.q)
    setCategory('all')
    setLimit(0)
  }, [certQuery])

  const found = certificates.filter((c) => (category === 'all' || c.category === category) && matches(c, query))
  const filtering = query.trim() !== '' || category !== 'all'
  const collapsed = PAGE
  const shown = found.slice(0, limit || collapsed)
  const active = shown.find((c) => c.id === picked) ?? shown[0]
  const choose = (id: CategoryId | 'all') => {
    setCategory(id)
    setLimit(0)
  }

  return (
    <Section
      id="certifications"
      tone="paper"
      title="Certifications"
      intro={`${certificates.length} certifications across ${categories.length} areas, ${verifiable} with an online verification link. Filter or search, then select one to see it.`}
    >
      <div className="explorer" data-reveal="">
        <div className="cats" role="group" aria-label="Filter by category">
          <button type="button" className="cats__item" aria-pressed={category === 'all'} onClick={() => choose('all')}>
            <span>All</span> <small>{certificates.length}</small>
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="cats__item" aria-pressed={category === c.id} onClick={() => choose(category === c.id ? 'all' : c.id)} title={c.label}>
              <span aria-hidden="true">{c.short}</span><span className="sr-only">{c.label}</span>{' '}
              <small>{certificates.filter((x) => x.category === c.id).length}</small>
            </button>
          ))}
        </div>

        <div className="search">
          <Search size={17} aria-hidden="true" />
          <label htmlFor="cert-search" className="sr-only">Search certifications</label>
          <input id="cert-search" type="search" placeholder="Search by name, issuer or ID…" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(0) }} autoComplete="off" />
          {query && <button type="button" onClick={() => { setQuery(''); setLimit(0) }} aria-label="Clear search"><X size={16} aria-hidden="true" /></button>}
        </div>

        <p className="explorer__count mono" role="status">
          {category === 'all' ? (filtering ? 'Search results' : 'Highlights') : categories.find((c) => c.id === category)!.label}
          {' · '}showing {shown.length} of {found.length}
        </p>

        {found.length ? (
          <div className="explorer__body">
            <ul id="cert-list" key={category}>
              {shown.map((c, i) => (
                <Row key={c.id} c={c} index={i} selected={active?.id === c.id} expanded={picked === c.id} onSelect={() => setPicked(picked === c.id ? null : c.id)} />
              ))}
            </ul>
            <div className="cert-panel">
              <Thumb c={active} />
              <h3>{active.title}</h3>
              <Details c={active} />
            </div>
          </div>
        ) : (
          <p className="explorer__empty">
            No certification matches “{query}”. <button type="button" className="text-btn" onClick={() => { setQuery(''); choose('all') }}>Reset filters</button>
          </p>
        )}

        {found.length > collapsed && (
          <div className="explorer__more">
            {shown.length < found.length ? (
              <button type="button" className="btn btn--outline" onClick={() => setLimit(found.length)} aria-controls="cert-list">
                Show all {found.length} <ChevronDown size={16} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="btn btn--outline" aria-controls="cert-list" onClick={() => { setLimit(0); document.getElementById('certifications')?.scrollIntoView() }}>
                Show less <ChevronUp size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </Section>
  )
}
