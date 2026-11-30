import { site } from '../content/site'
import Section from './Section'
import './About.css'

export default function About() {
  const { heading, paragraphs } = site.about
  return (
    <Section id="about" number="01" label="About" heading={heading}>
      <div className="about-body">
        {paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>
    </Section>
  )
}
