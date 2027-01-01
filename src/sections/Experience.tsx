import { CircleCheck, Download, ExternalLink, Eye } from 'lucide-react'
import { Section } from '../components/Section'
import { internships } from '../data/experience'

export function Experience() {
  return (
    <Section id="experience" tone="alt" title="Internships" intro="Two full stack development internships, both completed.">
      <div className="timeline-wrap">
      <p className="timeline__period" data-reveal="">
        Nov – Dec <span>2026</span>
      </p>
      <ol className="timeline">
        {internships.map((j) => (
          <li key={j.organization} className="timeline__item" data-reveal="">
            <div className="job">
              <h3 className="job__org">{j.organization}</h3>
              <p className="job__when"><span>{j.period}</span><span className="timeline__done"><CircleCheck size={15} aria-hidden="true" /> {j.status}</span></p>
              <p className="job__role">{j.role}</p>
              <p className="job__desc">{j.description}</p>
              <h4 className="mono job__label">Learning outcomes</h4>
              <ul className="job__outcomes">{j.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
              <h4 className="mono job__label">Technologies</h4>
              <ul className="stack stack--light mono">{j.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
              {[['Completion certificate', j.certificateUrl], ['Letter of recommendation', j.lorUrl]].map(([label, url]) => url && (
                <div key={label} className="job__doc">
                  <span>{label} <small>PDF</small></span>
                  <a className="link-inline" href={url} target="_blank" rel="noopener noreferrer"><Eye size={14} aria-hidden="true" /> View<span className="sr-only"> {j.organization} {label} (opens in a new tab)</span></a>
                  <a className="link-inline" href={url} download><Download size={14} aria-hidden="true" /> Download<span className="sr-only"> {j.organization} {label}</span></a>
                </div>
              ))}
              <div className="job__links">
                <a className="link-inline" href={j.programmeUrl} target="_blank" rel="noopener noreferrer">
                  Official programme <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </Section>
  )
}
