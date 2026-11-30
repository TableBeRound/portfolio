import { site } from '../content/site'
import Section from './Section'
import './Skills.css'

export default function Skills() {
  const { heading, groups } = site.skills
  return (
    <Section id="skills" number="02" label="Skills" heading={heading}>
      <div className="skills-grid">
        {groups.map((group, i) => (
          <div key={i} className="skills-group">
            <h3 className="skills-label">{group.label}</h3>
            <ul className="skills-items">
              {group.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
