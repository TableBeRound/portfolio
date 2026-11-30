import { site } from '../content/site'
import './Projects.css'

export default function Projects() {
  const { heading, items } = site.projects
  return (
    <section
      id="projects"
      className="wrap projects"
      aria-labelledby="projects-heading"
    >
      <p className="eyebrow">
        <b>03</b> / Projects
      </p>
      <h2 id="projects-heading">{heading}</h2>
      <ul className="projects-list">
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
    </section>
  )
}
