import { site } from '../content/site'
import './Header.css'

// Fixed bar: name, title, and "Looking for work", which jumps to the footer links.
export default function Header() {
  return (
    <header className="site-bar">
      <div className="wrap site-header">
        <p className="site-name">{site.name}</p>
        <p className="site-title">{site.title}</p>
        <a className="site-status" href="#contact">
          {/* Lucide "briefcase-business" icon, ISC licence */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 12h.01" />
            <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            <path d="M22 13a18.15 18.15 0 0 1-20 0" />
            <rect width="20" height="14" x="2" y="6" rx="2" />
          </svg>
          <span>{site.status}</span>
        </a>
      </div>
    </header>
  )
}
