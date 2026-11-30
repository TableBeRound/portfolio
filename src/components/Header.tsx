import { site } from '../content/site'
import './Header.css'

// Only link sections that exist on the page; add About, Skills and Contact as they are built.
const navItems = [{ href: '#projects', label: 'Projects' }]

export default function Header() {
  return (
    <header className="wrap site-header">
      <a className="wordmark" href="#top">
        <span className="wordmark-mark" aria-hidden="true">
          <i />
          <i />
        </span>
        {site.name}
      </a>
      <nav aria-label="Sections">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
