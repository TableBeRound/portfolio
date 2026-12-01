import { site } from '../content/site'
import BreakWord from './BreakWord'
import './Hero.css'

// White hero: the impact statement.
export default function Hero() {
  const { before, after, line2 } = site.hero
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero-inner">
        <h1 id="hero-heading" className="hero-head">
          {before} <BreakWord /> {after}
          <br />
          {line2}
        </h1>
      </div>
    </section>
  )
}
