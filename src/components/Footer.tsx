import { Fragment } from 'react'
import { site } from '../content/site'
import './Footer.css'

// The current year, read from the visitor's clock when the page loads, so © never goes stale
const year = new Date().getFullYear()

const links = [
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'GitHub', href: site.links.github },
  { label: 'Résumé (PDF)', href: site.links.resume },
]

// Violet band at the end of the page: the ask, the three links, then ©.
// "Looking for work" in the top bar jumps here (#contact).
export default function Footer() {
  const { heading } = site.contact
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-inner">
        <h2 className="footer-heading">
          {heading[0]}
          <br />
          {heading[1]}
        </h2>

        <ul className="footer-links">
          {links.map((link, i) => (
            <Fragment key={link.label}>
              {i > 0 && (
                <li className="footer-bar" aria-hidden="true">
                  |
                </li>
              )}
              <li>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </Fragment>
          ))}
        </ul>

        <p className="footer-copy">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  )
}
