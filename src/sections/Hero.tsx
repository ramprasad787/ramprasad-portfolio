import { ArrowRight, FileText, Linkedin } from 'lucide-react'
import { site } from '../config/site'
import { useUi } from '../context/ui'
import { HeroPhoto } from '../components/HeroPhoto'

const facts = [
  ['Studying', 'B.Tech Information Technology, Velammal Engineering College, class of 2028'],
  ['Experience', 'Two full stack development internships, completed November to December 2026'],
  ['Availability', 'Open to software internships and entry-level roles'],
]

export function Hero() {
  const { open } = useUi()
  return (
    <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__name">
              <span className="hero__line"><span>{site.name}</span></span>
            </span>{' '}
            <span className="hero__role">{site.designation}</span>
          </h1>
          <p className="hero__lede">
            B.Tech Information Technology student building full stack web applications with React, Node.js, MongoDB and MySQL, on a foundation of
            Java, data structures and algorithms.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--outline" href="#contact">Contact me</a>
          </div>
          <div className="hero__more">
            <button type="button" className="link-inline" onClick={() => open({ type: 'resume' })}>
              <FileText size={16} aria-hidden="true" /> Resume
            </button>
            <a className="link-inline" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <HeroPhoto />
      </div>

      <dl className="container hero__facts">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
