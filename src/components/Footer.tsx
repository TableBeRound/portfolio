import { site } from '../content/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <p>
        © {year} {site.name}
      </p>
      <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a href={site.links.github} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
    </footer>
  )
}
