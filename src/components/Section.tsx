import type { ReactNode } from 'react'
import { sectionNumber, type SectionId } from '../config/sections'

interface Props {
  id: SectionId
  tone: 'paper' | 'alt' | 'dark'
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
}

/** Shared section shell. The number comes from config/sections.ts, so it always matches the navigation. */
export function Section({ id, tone, title, intro, children }: Props) {
  return (
    <section id={id} tabIndex={-1} className={`section section--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head" data-reveal="">
          <span className="section-num" aria-hidden="true">{sectionNumber(id)}</span>
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          {intro ? <p className="section-intro">{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  )
}
