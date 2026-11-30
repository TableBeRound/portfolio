import { site } from '../content/site'
import Section from './Section'
import './Contact.css'

export default function Contact() {
  const { heading, links } = site.contact
  return (
    <Section id="contact" number="04" label="Contact" heading={heading}>
      <ul className="rows contact-list">
        {links.map((link) => (
          <li key={link.label}>
            <a
              className="contact-link"
              href={link.href}
              {...('external' in link && link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              {...('download' in link && link.download ? { download: '' } : {})}
            >
              <span className="contact-label">{link.label}</span>
              <span className="contact-value">{link.value}</span>
              <span className="contact-arrow" aria-hidden="true">
                {'download' in link && link.download ? '↓' : '↗'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
