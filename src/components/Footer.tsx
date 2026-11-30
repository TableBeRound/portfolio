import { site } from '../content/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <p>
        © {year} {site.name}
      </p>
    </footer>
  )
}
