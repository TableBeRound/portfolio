import { Fragment } from 'react'
import { site } from '../content/site'
import BreakWord from './BreakWord'
import './Hero.css'

// Cream hero: the impact statement, the two actions, then the five testing topics.
export default function Hero() {
  const { before, after, line2, topics } = site.hero
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero-inner">
        <h1 id="hero-heading" className="hero-head">
          {before} <BreakWord /> {after}
          <br />
          {line2}
        </h1>
        <div className="hero-actions">
          <a className="btn btn-primary" href={site.links.email}>
            Get in touch
          </a>
          <a className="btn btn-outline" href={site.links.resume}>
            Résumé (PDF)
          </a>
        </div>
        <ul className="hero-topics">
          {topics.map((topic, i) => (
            <Fragment key={topic}>
              {i > 0 && (
                <li className="hero-bar" aria-hidden="true">
                  |
                </li>
              )}
              <li>{topic}</li>
            </Fragment>
          ))}
        </ul>
      </div>
      <a className="hero-cue" href="#about">
        Here’s how <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
