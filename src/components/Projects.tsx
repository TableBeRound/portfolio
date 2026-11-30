import { site } from '../content/site'
import Section from './Section'
import './Projects.css'

export default function Projects() {
  const { heading, items } = site.projects
  return (
    <Section id="projects" number="03" label="Projects" heading={heading}>
      <ul className="rows projects-list">
        {items.map((p, i) => (
          <li key={i}>
            <span className="projects-name">{p.name}</span>
            <span className="projects-index" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="projects-kind">{p.kind}</p>
              <p className="projects-desc">{p.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
