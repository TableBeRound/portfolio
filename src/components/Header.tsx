import { site } from '../content/site'
import './Header.css'

// On phones only Contact stays visible (see Header.css); the rest is a short scroll away.
const navItems = [
  { href: '#about', label: 'About', phone: false },
  { href: '#skills', label: 'Skills', phone: false },
  { href: '#projects', label: 'Projects', phone: false },
  { href: '#contact', label: 'Contact', phone: true },
]

export default function Header() {
  return (
    <header className="wrap site-header">
      <a className="wordmark" href="#main">
        <span className="wordmark-mark" aria-hidden="true">
          <i />
          <i />
        </span>
        {site.name}
      </a>
      <nav aria-label="Sections">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={item.phone ? undefined : 'nav-wide'}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
