import { useState } from 'react'
import { Section } from '../components/Section'
import { TechIcon } from '../components/TechIcon'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'

const usedIn = (skill: string) => projects.filter((p) => p.stack.some((s) => s === skill || (skill === 'HTML5' && s === 'HTML') || (skill === 'CSS3' && s === 'CSS'))).map((p) => p.name)

export function Skills() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <Section id="skills" tone="paper" title="Skills" intro="Grouped by area, no ratings. Select a technology to see which of my projects use it.">
      <p className="skills__readout" role="status">
        {!picked && 'No technology selected.'}
        {picked && (
          <>
            <strong>{picked}</strong>
            {usedIn(picked).length ? <> is used in <a href="#projects">{usedIn(picked).join(', ')}</a>.</> : ' is part of my toolkit; none of the three showcased projects lists it.'}
          </>
        )}
      </p>
      <div>
        {skillGroups.map((g) => (
          <div key={g.id} className="skills__group" data-reveal="">
            <h3 className="skills__title">{g.title}</h3>
            <ul className="chips" aria-label={g.title}>
              {g.items.map((item) => (
                <li key={item}>
                  <button type="button" className="tech" aria-pressed={picked === item} onClick={() => setPicked(picked === item ? null : item)}>
                    <TechIcon name={item} />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
