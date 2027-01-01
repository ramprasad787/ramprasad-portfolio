import { useEffect, useState } from 'react'
import { FileText, Menu, Search, SquareTerminal, X } from 'lucide-react'
import { sectionNumber, sections, type SectionId } from '../config/sections'
import { useUi } from '../context/ui'
import { site } from '../config/site'

export function Header({ active }: { active: SectionId }) {
  const [menu, setMenu] = useState(false)
  const { open } = useUi()

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    const wide = window.matchMedia('(min-width: 1140px)')
    const onWide = () => wide.matches && setMenu(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [menu])

  const links = sections.filter((s) => s.numbered)

  return (
    <header className={`site-header${active !== 'home' || menu ? ' is-solid' : ''}`}>
      <div className="container site-header__bar">
        <a className="brand" href="#home" aria-label="Ramprasad V — home" onClick={() => setMenu(false)}>
          <span className="brand__mark" aria-hidden="true">RV</span>
          <span className="brand__name">{site.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          <ul>
            {links.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : undefined} aria-current={active === s.id ? 'location' : undefined}>
                  <span className="nav-desktop__n" aria-hidden="true">{sectionNumber(s.id)}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="tool" onClick={() => open({ type: 'palette' })} aria-label="Open command palette (Ctrl+K)" title="Search (Ctrl+K)">
            <Search size={17} aria-hidden="true" />
          </button>
          <button type="button" className="tool tool--wide" onClick={() => open({ type: 'terminal' })} aria-label="Open developer terminal" title="Terminal">
            <SquareTerminal size={17} aria-hidden="true" />
          </button>
          <button type="button" className="btn btn--small btn--ghost header-resume" onClick={() => open({ type: 'resume' })}>
            <FileText size={15} aria-hidden="true" /> Resume
          </button>
          <button type="button" className="tool menu-toggle" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((v) => !v)}>
            {menu ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile" hidden={!menu}>
        <ul className="container">
          {links.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={active === s.id ? 'is-active' : undefined} aria-current={active === s.id ? 'location' : undefined} onClick={() => setMenu(false)}>
                <span className="nav-mobile__n">{sectionNumber(s.id)}</span>
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => { setMenu(false); open({ type: 'resume' }) }}>
              <span className="nav-mobile__n">CV</span>Resume
            </button>
          </li>
          <li>
            <button type="button" onClick={() => { setMenu(false); open({ type: 'terminal' }) }}>
              <span className="nav-mobile__n">&gt;_</span>Terminal
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
