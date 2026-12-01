import { useEffect, useState, type CSSProperties } from 'react'
import { site } from '../content/site'
import './BreakWord.css'

const word = site.hero.word
const EFFECTS = ['glitch', 'split', 'shatter'] as const
const TURN = 4000 // ms per effect, same as --break-dur in BreakWord.css

// Shatter: each letter drifts to its own random spot. Picked once on load, not on every render.
const shards = [...word].map((ch, i) => ({
  ch,
  style: {
    '--i': i,
    '--x': `${(Math.random() * 0.3 - 0.15).toFixed(2)}em`,
    '--y': `${(Math.random() * 0.4 + 0.07).toFixed(2)}em`,
    '--r': `${Math.round(Math.random() * 40 - 20)}deg`,
  } as CSSProperties,
}))

// The headline's coloured word. Plays glitch, then split, then shatter, one per turn.
// Changing the class restarts the animation. With reduced motion it stays still.
export default function BreakWord() {
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTurn((t) => (t + 1) % EFFECTS.length), TURN)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={`break-word ${EFFECTS[turn]}`} data-text={word}>
      {word}
      <span className="break-shards" aria-hidden="true">
        {shards.map(({ ch, style }, i) => (
          <span key={i} style={style}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  )
}
