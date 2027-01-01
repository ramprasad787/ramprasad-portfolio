import { Section } from '../components/Section'
import { achievements } from '../data/achievements'
import { education } from '../data/education'

const approach = [
  {
    title: 'Foundations',
    text: 'I am pursuing a B.Tech in Information Technology at Velammal Engineering College (class of 2028), building on Java, data structures and algorithms, OOP and database fundamentals.',
  },
  {
    title: 'What I build',
    text: 'Web applications that connect clear interfaces to server logic and databases, using React, Node.js, Express, MongoDB and MySQL.',
  },
  {
    title: 'Where I’m heading',
    text: 'I aim to grow as a software engineer on a team that ships useful products, while deepening my knowledge of AWS, data analysis and machine learning basics.',
  },
]

export function About() {
  return (
    <Section id="about" tone="alt" title="About">
      <p className="about__lead" data-reveal="">
        I’m an aspiring software engineer who enjoys turning everyday problems into practical, well-structured web applications.
      </p>

      <ol className="approach">
        {approach.map((a) => (
          <li key={a.title} data-reveal="">
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </li>
        ))}
      </ol>

      <div className="ledger">
        <div id="achievements" tabIndex={-1} data-reveal="">
          <h3 className="ledger__title">Practice and teamwork</h3>
          <ul>
            {achievements.map((a) => (
              <li key={a.id}>
                <h4>{a.title}</h4>
                <p className="ledger__key">{a.metric} <span>{a.metricLabel}</span></p>
                <p>{a.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div id="education" tabIndex={-1} data-reveal="">
          <h3 className="ledger__title">Education</h3>
          <ol>
            {education.map((e) => (
              <li key={e.level}>
                <h4>{e.level}</h4>
                {e.score && <p className="ledger__key">{e.score}</p>}
                <p>{e.institution}{e.period ? `, ${e.period}` : ''}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
