import { useEffect } from 'react'

/**
 * Lets the hero's light follow the pointer a little (desktop only). It only writes two CSS variables
 * (--px / --py, from -0.5 to 0.5) on #home; the CSS decides what moves. Renders nothing.
 */
export default function HeroPointerParallax() {
  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero) return
    if (!window.matchMedia('(hover: hover)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect()
        hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    const onLeave = () => {
      hero.style.setProperty('--px', '0')
      hero.style.setProperty('--py', '0')
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return null
}
