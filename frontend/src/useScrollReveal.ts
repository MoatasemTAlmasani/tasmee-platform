import { useLayoutEffect } from 'react'
import { animate } from 'framer-motion'

/**
 * Scroll reveal for the existing page markup. It works on elements already in the DOM, so no wrapper
 * elements are added. Elements are hidden before the first paint (data-reveal="pending"), animated by
 * Framer Motion when they enter the viewport, then fully released (inline styles cleared) so the CSS
 * hover effects keep working.
 *
 * Each kind of element enters in its own calm way:
 *  - section heads: fade up out of a soft blur
 *  - two-column layouts: the columns glide in from opposite sides
 *  - cards and tiles: rise and settle with a slight scale
 *  - big panels: a longer, slower rise
 *
 * Nothing is hidden when the user prefers reduced motion or IntersectionObserver is missing.
 */
const TARGETS = [
  '.section-head',
  '.section .split > *',
  '.section .grid > *',
  '.experience-card',
  '.feature-band',
  '.steps > li',
  '.journey-card',
  '.mission-card',
  '.mission-verse',
  '.testimonial-card',
  '.faq-item',
  '.contact-grid > *',
  '.premium-showcase .showcase-intro',
  '.showcase-copy > *',
  '.dashboard-preview',
  '.dash-metric',
  '.role-showcase-card',
  '.feature-tile',
  '.catalog-card',
  '.program-node',
  '.module-row',
  '.audience-arch',
  '.roles-showcase',
  '.feature-band > *',
].join(',')

const HEADS = '.section-head, .premium-showcase .showcase-intro'
const SPLIT = '.section .split > *'
const PANELS = '.dashboard-preview, .roles-showcase, .mission-verse, .feature-band, .audience-arch'
const CARDS = '.card, .experience-card, .journey-card, .mission-card, .testimonial-card, .role-showcase-card, .feature-tile, .catalog-card, .program-node, .dash-metric'

const EASE: [number, number, number, number] = [0.16, 0.78, 0.22, 1]

function release(el: HTMLElement) {
  el.style.removeProperty('opacity')
  el.style.removeProperty('transform')
  el.style.removeProperty('filter')
}

function motionFor(el: HTMLElement, rtl: boolean) {
  if (el.matches(HEADS)) {
    return { keyframes: { opacity: [0, 1], y: [18, 0], filter: ['blur(8px)', 'blur(0px)'] }, duration: 0.95 }
  }
  if (el.matches(SPLIT)) {
    const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el)
    // The first column comes in from the reading-start side, the second from the opposite side.
    const fromStart = index % 2 === 0
    const direction = fromStart === rtl ? 1 : -1
    return { keyframes: { opacity: [0, 1], x: [direction * 44, 0] }, duration: 1 }
  }
  if (el.matches(PANELS)) {
    return { keyframes: { opacity: [0, 1], y: [36, 0], scale: [0.97, 1] }, duration: 1.05 }
  }
  if (el.matches(CARDS)) {
    return { keyframes: { opacity: [0, 1], y: [28, 0], scale: [0.95, 1] }, duration: 0.85 }
  }
  return { keyframes: { opacity: [0, 1], y: [26, 0] }, duration: 0.85 }
}

export function useScrollReveal(enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const targets = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
    if (!targets.length) return

    const rtl = document.documentElement.dir === 'rtl'
    const timers = new Set<number>()
    const running = new Set<{ stop: () => void }>()
    let batch = 0
    let flushQueued = false

    targets.forEach((el) => el.setAttribute('data-reveal', 'pending'))

    const reveal = (el: HTMLElement) => {
      // Elements entering in the same frame are staggered; later ones start immediately.
      const delay = Math.min(batch++ * 90, 360)
      if (!flushQueued) {
        flushQueued = true
        requestAnimationFrame(() => { batch = 0; flushQueued = false })
      }
      const timer = window.setTimeout(() => {
        timers.delete(timer)
        if (!el.isConnected) return
        el.setAttribute('data-reveal', 'running')
        el.classList.add('is-in')
        const { keyframes, duration } = motionFor(el, rtl)
        const controls = animate(el, keyframes, { duration, ease: EASE })
        running.add(controls)
        const settle = () => {
          running.delete(controls)
          if (!el.isConnected) return
          release(el)
          el.setAttribute('data-reveal', 'done')
        }
        controls.then(settle, settle)
      }, delay)
      timers.add(timer)
    }

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach((entry) => {
          observer.unobserve(entry.target)
          reveal(entry.target as HTMLElement)
        })
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' })

    targets.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      timers.forEach((timer) => window.clearTimeout(timer))
      running.forEach((controls) => controls.stop())
      targets.forEach((el) => {
        el.removeAttribute('data-reveal')
        el.classList.remove('is-in')
        release(el)
      })
    }
  }, [enabled])
}
