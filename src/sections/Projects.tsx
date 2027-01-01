import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { useUi } from '../context/ui'
import { sectionNumber } from '../config/sections'
import { projects } from '../data/projects'

const PIN_QUERY = '(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)'
const last = projects.length - 1

export function Projects() {
  const { open } = useUi()
  const [index, setIndex] = useState(0)
  const pin = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  // Set while the gallery is pinned: the page scroll range that drives it.
  const range = useRef<{ start: number; end: number } | null>(null)

  const go = useCallback((i: number, behavior?: ScrollBehavior) => {
    const n = Math.max(0, Math.min(last, i))
    const r = range.current
    if (r) window.scrollTo({ top: r.start + ((r.end - r.start) * n) / last, behavior })
    else {
      const slide = track.current!.children[n] as HTMLElement
      const view = viewport.current!
      view.scrollTo({ left: slide.offsetLeft - (view.clientWidth - slide.offsetWidth) / 2, behavior })
      setIndex(n)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    let revert: (() => void) | undefined
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add(PIN_QUERY, () => {
        const el = pin.current!
        el.classList.add('is-pinned')
        viewport.current!.scrollLeft = 0
        const distance = () => track.current!.scrollWidth - viewport.current!.clientWidth
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            onUpdate: (self) => setIndex(Math.round(self.progress * last)),
            onRefresh: (self) => (range.current = { start: self.start, end: self.end }),
          },
        })
        range.current = { start: tween.scrollTrigger!.start, end: tween.scrollTrigger!.end }
        return () => {
          range.current = null
          el.classList.remove('is-pinned')
        }
      })
      revert = () => mm.revert()
      // Pinning adds page height, so put a linked section back in view.
      ScrollTrigger.refresh()
      const target = location.hash && document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
    }).catch(() => {}) // the gallery still swipes without it
    return () => {
      cancelled = true
      revert?.()
    }
  }, [])

  // Links from the command palette to one project.
  useEffect(() => {
    const onGoto = (e: Event) => {
      const i = projects.findIndex((p) => `project-${p.id}` === (e as CustomEvent<string>).detail)
      if (i < 0) return
      e.preventDefault()
      if (!range.current) document.getElementById('projects')!.scrollIntoView()
      go(i)
    }
    window.addEventListener('portfolio:goto', onGoto)
    return () => window.removeEventListener('portfolio:goto', onGoto)
  }, [go])

  const onScroll = () => {
    if (range.current) return
    const view = viewport.current!
    const max = view.scrollWidth - view.clientWidth
    if (max > 0) setIndex(Math.round((view.scrollLeft / max) * last))
  }
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    go(index + step)
  }

  return (
    <section id="projects" tabIndex={-1} className="work" aria-labelledby="projects-title">
      <div ref={pin} className="work__pin">
        <div className="container work__head">
          <div className="work__heading">
            <span className="section-num" aria-hidden="true">{sectionNumber('projects')}</span>
            <h2 id="projects-title" className="section-title">Projects</h2>
          </div>
          <div className="work__nav">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project"><ArrowLeft size={18} aria-hidden="true" /></button>
            <p className="mono work__count" aria-live="polite">{index + 1} / {projects.length}</p>
            <button type="button" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next project"><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={viewport} className="work__viewport" onScroll={onScroll} onKeyDown={onKey} tabIndex={0} role="group" aria-label="Project gallery. Use the left and right arrow keys.">
          <div ref={track} className="work__track">
            {projects.map((p, i) => (
              <article
                key={p.id}
                id={`project-${p.id}`}
                className="slide"
                aria-labelledby={`${p.id}-title`}
                onFocus={(e) => e.target.matches(':focus-visible') && i !== index && go(i, 'instant')}
              >
                <div className="slide__info">
                  <p className="slide__cat">{p.category}</p>
                  <h3 id={`${p.id}-title`} className="slide__title">{p.name}</h3>
                  {p.subtitle && <p className="slide__sub">{p.subtitle}</p>}
                  <p className="slide__summary">{p.summary}</p>
                  <dl className="slide__brief">
                    <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                  </dl>
                  <div className="slide__actions">
                    <button type="button" className="btn btn--small btn--primary" onClick={() => open({ type: 'project', id: p.id })}>
                      <Info size={14} aria-hidden="true" /> Case study<span className="sr-only"> of {p.name}</span>
                    </button>
                  </div>
                </div>
                <dl className="slide__brief slide__detail">
                  <div><dt>Key features</dt><dd><ul className="slide__features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></dd></div>
                  <div><dt>My contribution</dt><dd>{p.contributions.join(' ')}</dd></div>
                  <div><dt>Technologies</dt><dd><ul className="stack mono">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
