import type { CSSProperties } from 'react'

/** Pre-computed so the layer is stable between renders: position, size, speed, delay and sideways drift. */
const MOTES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 3 + (i % 4),
  duration: 22 + ((i * 7) % 16),
  delay: -((i * 3.7) % 30),
  drift: ((i % 5) - 2) * 18,
}))

/**
 * Slow golden specks of light rising through the page, like dust in a sunbeam. Pure CSS (transform and
 * opacity only), never intercepts clicks, hidden for reduced motion, thinned out on phones.
 */
export default function FloatingMotes() {
  return (
    <div className="floating-motes" aria-hidden="true">
      {MOTES.map((m, i) => (
        <span
          key={i}
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
            '--drift': `${m.drift}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
