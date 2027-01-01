import { FileText, Linkedin } from 'lucide-react'
import { Section } from '../components/Section'
import { ContactForm } from '../components/ContactForm'
import { site } from '../config/site'
import { useUi } from '../context/ui'

export function Contact() {
  const { open } = useUi()
  return (
    <Section id="contact" tone="dark" title="Let’s build something." intro="I’m looking for internship and entry-level software roles. If you have one, or a project you want to talk through, send me a message.">
      <div className="contact__grid">
        <div data-reveal="">
          <ul className="contact__list">
            <li>
              <span className="mono">LinkedIn</span>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/ramprasad-v-7aa432298<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li><span className="mono">Location</span><span>{site.location}</span></li>
          </ul>
          <div className="contact__actions">
            <a className="btn btn--ghost-light" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} aria-hidden="true" /> Connect<span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
            <button type="button" className="btn btn--ghost-light" onClick={() => open({ type: 'resume' })}>
              <FileText size={17} aria-hidden="true" /> Resume
            </button>
          </div>
        </div>
        <div data-reveal="">
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
