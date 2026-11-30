import type { ReactNode } from 'react'
import './Section.css'

type Props = {
  id: string
  number: string // shown as the periwinkle index, e.g. "01"
  label: string
  heading: string
  children: ReactNode
}

// Shared shell for the content sections: eyebrow, heading, then the section's own content.
export default function Section({
  id,
  number,
  label,
  heading,
  children,
}: Props) {
  return (
    <section id={id} className="wrap section" aria-labelledby={`${id}-heading`}>
      <p className="section-eyebrow">
        <b>{number}</b> / {label}
      </p>
      <h2 id={`${id}-heading`} className="section-heading">
        {heading}
      </h2>
      {children}
    </section>
  )
}
