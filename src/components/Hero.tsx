import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { site } from '../content/site'
import { CENTRED, computeLayout, LETTERS, type Layout } from './heroLayout'
import './Hero.css'

const [first, last] = site.name.toUpperCase().split(' ')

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

function Letter({ ch, row, col }: { ch: string; row: number; col: number }) {
  return (
    <span
      className="hero-tile hero-letter"
      aria-hidden="true"
      style={{ gridRow: row, gridColumn: col }}
      onPointerMove={drift}
      onPointerLeave={settle}
    >
      <b>{ch}</b>
    </span>
  )
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState<Layout | null>(null)

  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    const centred = matchMedia(CENTRED)
    const update = () =>
      setLayout(computeLayout(el.clientWidth, centred.matches))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    centred.addEventListener('change', update)
    return () => {
      observer.disconnect()
      centred.removeEventListener('change', update)
    }
  }, [])

  const span = layout?.span ?? LETTERS + 3
  const vars = (
    layout
      ? {
          '--span': layout.span,
          '--s': `${layout.size}px`,
          '--x': `${layout.offset}px`,
        }
      : undefined
  ) as CSSProperties | undefined

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-stage" ref={stage} style={vars}>
        {layout && (
          <div className="hero-field" aria-hidden="true">
            {/* Hover squares on the TUCKER row and the LAVELL row; none on the title band.
                The LAVELL row starts below the band and its two gaps (--band, --gap-y in Hero.css). */}
            {['0px', 'calc(var(--s) + var(--band) + var(--gap-y) * 2)'].flatMap(
              (top, row) =>
                Array.from({ length: layout.columns }, (_, c) => (
                  <span
                    key={`${row}-${c}`}
                    className="hero-tile"
                    style={{
                      left: c * layout.size,
                      top,
                      width: layout.size,
                      height: layout.size,
                    }}
                    onPointerMove={drift}
                    onPointerLeave={settle}
                  />
                )),
            )}
          </div>
        )}
        {/* Ruled band behind the title row */}
        <div className="hero-band" aria-hidden="true" />
        <h1 id="hero-name" className="sr-only">
          {site.name}
        </h1>
        <div className="hero-name">
          {/* TUCKER, left on the top row */}
          {[...first].map((ch, i) => (
            <Letter key={`f${i}`} ch={ch} row={1} col={i + 1} />
          ))}

          <p className="hero-role">{site.title}</p>

          {/* LAVELL on the bottom row: under the K on desktop, directly under TUCKER when centred */}
          {[...last].map((ch, i) => (
            <Letter
              key={`l${i}`}
              ch={ch}
              row={3}
              col={span - LETTERS + i + 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
