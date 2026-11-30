import { Fragment } from 'react'
import { site } from '../content/site'
import './Statement.css'

// The value statement on a white band under the hero: a centred statement, five topics spaced
// evenly across the content width with a bar halfway between each pair, then the two actions.
export default function Statement() {
  const { lead, topics } = site.statement
  return (
    <section className="statement" aria-label="Summary">
      <div className="wrap statement-inner">
        <p className="statement-lead">{lead}</p>
        <ul className="statement-topics">
          {topics.map((topic, i) => (
            <Fragment key={topic}>
              {i > 0 && (
                <li className="statement-bar" aria-hidden="true">
                  |
                </li>
              )}
              <li>{topic}</li>
            </Fragment>
          ))}
        </ul>
        <div className="statement-actions">
          <a className="btn btn-primary" href="#contact">
            Get in touch
          </a>
          <a className="btn btn-outline" href={site.links.resume}>
            Résumé (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
