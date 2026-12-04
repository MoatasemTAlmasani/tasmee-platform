import { useLayoutEffect } from 'react'
import { animate } from 'framer-motion'

/**
 * "Typing" reveal for section headings and their lead paragraph.
 *
 * The text itself is never touched: no characters are inserted, split or removed, so the
 * DOM-based Arabic/English dictionary in i18n.ts (MutationObserver) keeps working and screen
 * readers always get the full sentence. Instead the element is revealed with an animated
 * clip-path that follows the real text lines, line by line, in the reading direction
 * (right-to-left for Arabic, left-to-right for English), advancing in character-sized steps
 * so it feels like writing rather than a smooth wipe.
 *
 * Nothing is hidden when the user prefers reduced motion, or when clip-path path() or
 * IntersectionObserver are not supported.
 */

type Line = { top: number; bottom: number; left: number; right: number; w: number }

const HEADS = '.site-shell main .section-head'
const PAD = 28

function measureLines(el: HTMLElement): { lines: Line[]; height: number } {
  const box = el.getBoundingClientRect()
  const range = document.createRange()
  range.selectNodeContents(el)
  const rects = Array.from(range.getClientRects())
    .filter((r) => r.width > 1 && r.height > 1)
    .sort((a, b) => a.top - b.top || a.left - b.left)
  const lines: Line[] = []
  for (const r of rects) {
    const last = lines[lines.length - 1]
    if (last && Math.abs(r.top - last.top) < r.height * 0.6) {
      last.left = Math.min(last.left, r.left)
      last.right = Math.max(last.right, r.right)
      last.bottom = Math.max(last.bottom, r.bottom)
    } else {
      lines.push({ top: r.top, bottom: r.bottom, left: r.left, right: r.right, w: 0 })
    }
  }
  lines.forEach((l) => {
    l.top -= box.top
    l.bottom -= box.top
    l.left -= box.left
    l.right -= box.left
    l.w = l.right - l.left
  })
  return { lines, height: box.height }
}

function buildPath(lines: Line[], height: number, fraction: number, rtl: boolean, charW: number): string {
  const total = lines.reduce((sum, l) => sum + l.w, 0)
  let pos = fraction * total
  let d = ''
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    const y0 = i === 0 ? -PAD : (lines[i - 1].bottom + l.top) / 2
    const y1 = i === lines.length - 1 ? height + PAD : (l.bottom + lines[i + 1].top) / 2
    const full = pos >= l.w
    let revealed = l.w
    if (!full) {
      const steps = Math.max(1, Math.round(l.w / charW))
      revealed = (Math.floor((Math.max(pos, 0) / l.w) * steps) / steps) * l.w
    }
    let xa: number
    let xb: number
    if (rtl) {
      xb = l.right + 8
      xa = full ? l.left - 8 : l.right - revealed
    } else {
      xa = l.left - 8
      xb = full ? l.right + 8 : l.left + revealed
    }
    d += `M${xa.toFixed(1)} ${y0.toFixed(1)}H${xb.toFixed(1)}V${y1.toFixed(1)}H${xa.toFixed(1)}Z`
    if (!full) break
    pos -= l.w
  }
  return d || 'M0 0H0.1V0.1H0Z'
}

export function useTypingReveal(enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    if (!(window.CSS && CSS.supports('clip-path', 'path("M0 0H1V1H0Z")'))) return

    const heads = Array.from(document.querySelectorAll<HTMLElement>(HEADS))
    if (!heads.length) return

    const timers = new Set<number>()
    const running = new Set<{ stop: () => void }>()
    const typed: HTMLElement[] = []

    const settle = (el: HTMLElement) => {
      el.style.removeProperty('clip-path')
      el.setAttribute('data-tw', 'done')
    }

    const typeOne = (el: HTMLElement, perChar: number, min: number, max: number, onDone: () => void) => {
      if (!el.isConnected) return onDone()
      const { lines, height } = measureLines(el)
      if (!lines.length) {
        settle(el)
        return onDone()
      }
      const style = getComputedStyle(el)
      const rtl = style.direction === 'rtl'
      const charW = Math.max(6, parseFloat(style.fontSize) * 0.5)
      const chars = (el.textContent || '').trim().length
      const duration = Math.min(max, Math.max(min, chars * perChar))
      el.setAttribute('data-tw', 'typing')
      el.style.clipPath = `path('${buildPath(lines, height, 0, rtl, charW)}')`
      const finish = () => {
        running.delete(controls)
        settle(el)
        onDone()
      }
      const controls = animate(0, 1, {
        duration,
        ease: 'linear',
        onUpdate: (v: number) => {
          el.style.clipPath = `path('${buildPath(lines, height, v, rtl, charW)}')`
        },
        onComplete: finish,
      })
      running.add(controls)
    }

    const play = (head: HTMLElement) => {
      const title = head.querySelector<HTMLElement>(':scope > h2')
      const lead = head.querySelector<HTMLElement>(':scope > p:not(.faq-mark)')
      head.setAttribute('data-tw-head', 'go')
      const startLead = () => {
        if (!lead) return
        const t = window.setTimeout(() => {
          timers.delete(t)
          typeOne(lead, 0.013, 0.8, 1.6, () => {})
        }, 120)
        timers.add(t)
      }
      const t0 = window.setTimeout(() => {
        timers.delete(t0)
        if (title) typeOne(title, 0.034, 0.7, 1.8, startLead)
        else startLead()
      }, 220)
      timers.add(t0)
    }

    heads.forEach((head) => {
      head.setAttribute('data-tw-head', 'pending')
      head.querySelectorAll<HTMLElement>(':scope > h2, :scope > p:not(.faq-mark)').forEach((el, i) => {
        if (el.tagName === 'P' && i > 1) return
        el.setAttribute('data-tw', 'pending')
        typed.push(el)
      })
    })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        observer.unobserve(entry.target)
        play(entry.target as HTMLElement)
      })
    }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' })

    heads.forEach((head) => observer.observe(head))

    return () => {
      observer.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
      running.forEach((c) => c.stop())
      heads.forEach((head) => head.removeAttribute('data-tw-head'))
      typed.forEach((el) => {
        el.removeAttribute('data-tw')
        el.style.removeProperty('clip-path')
      })
    }
  }, [enabled])
}
