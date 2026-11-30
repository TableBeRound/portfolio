import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { site } from '../content/site'
import { computeLayout, PHONE, type Layout } from './heroLayout'
import './Hero.css'

// Each letter's place on the grid. Desktop: TUCKER and LAVELL as 2x3 blocks in columns 1-2 and 5-6.
// Phone: TUCKER over LAVELL, 6 columns x 2 rows.
const letters = [
  { ch: 'T', desktop: [1, 1], phone: [1, 1] },
  { ch: 'U', desktop: [1, 2], phone: [1, 2] },
  { ch: 'C', desktop: [2, 1], phone: [1, 3] },
  { ch: 'K', desktop: [2, 2], phone: [1, 4] },
  { ch: 'E', desktop: [3, 1], phone: [1, 5] },
  { ch: 'R', desktop: [3, 2], phone: [1, 6] },
  { ch: 'L', desktop: [1, 5], phone: [2, 1] },
  { ch: 'A', desktop: [1, 6], phone: [2, 2] },
  { ch: 'V', desktop: [2, 5], phone: [2, 3] },
  { ch: 'E', desktop: [2, 6], phone: [2, 4] },
  { ch: 'L', desktop: [3, 5], phone: [2, 5] },
  { ch: 'L', desktop: [3, 6], phone: [2, 6] },
] as const

// Hover: the square drifts up to 4px toward the pointer. Mouse and pen only; off with reduced motion.
function drift(e: PointerEvent<HTMLElement>) {
  if (
    e.pointerType === 'touch' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty(
    '--dx',
    ((e.clientX - r.left) / r.width - 0.5) * 8 + 'px',
  )
  el.style.setProperty(
    '--dy',
    ((e.clientY - r.top) / r.height - 0.5) * 8 + 'px',
  )
}

function settle(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--dx')
  e.currentTarget.style.removeProperty('--dy')
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState<Layout | null>(null)

  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    const phone = matchMedia(PHONE)
    const update = () => setLayout(computeLayout(el.clientWidth, phone.matches))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    phone.addEventListener('change', update)
    return () => {
      observer.disconnect()
      phone.removeEventListener('change', update)
    }
  }, [])

  const vars = layout
    ? ({
        '--s': `${layout.size}px`,
        '--x': `${layout.offset}px`,
      } as CSSProperties)
    : undefined

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-stage" ref={stage} style={vars}>
        {layout && (
          <div className="hero-field" aria-hidden="true">
            {Array.from({ length: layout.rows * layout.columns }, (_, i) => (
              <span
                key={i}
                className="hero-tile"
                style={{
                  left: (i % layout.columns) * layout.size,
                  top: Math.floor(i / layout.columns) * layout.size,
                  width: layout.size,
                  height: layout.size,
                }}
                onPointerMove={drift}
                onPointerLeave={settle}
              />
            ))}
          </div>
        )}
        <h1 id="hero-name" className="sr-only">
          {site.name}
        </h1>
        <div className="hero-name" aria-hidden="true">
          {letters.map((l, i) => (
            <span
              key={i}
              className="hero-tile hero-letter"
              style={
                {
                  '--dr': l.desktop[0],
                  '--dc': l.desktop[1],
                  '--pr': l.phone[0],
                  '--pc': l.phone[1],
                } as CSSProperties
              }
              onPointerMove={drift}
              onPointerLeave={settle}
            >
              <b>{l.ch}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="title-card">
        <div className="wrap title-card-inner">
          <div>
            <p className="title-card-role">{site.title}</p>
            <p className="title-card-meta">
              <span>
                <span className="title-card-dot" aria-hidden="true" />
                {site.availability}
              </span>
              <span>{site.location}</span>
            </p>
          </div>
          <div className="title-card-actions">
            <a className="btn btn-primary" href={site.links.email}>
              Get in touch
            </a>
            <a className="btn btn-outline" href={site.links.resume}>
              Résumé (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
