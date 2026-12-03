import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Eight-pointed star (two rotated squares + ring) — the geometric motif of the Mihrab & Light identity. */
export function GirihStar({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={`girih-star ${className}`.trim()} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
      <rect x="9" y="9" width="22" height="22" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="22" height="22" stroke="currentColor" strokeWidth="1.4" transform="rotate(45 20 20)" />
      <circle cx="20" cy="20" r="4.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="1.3" fill="currentColor" />
    </svg>
  )
}

/** Hairline — star — hairline. Draws itself in once when it scrolls into view. */
export function OrnamentDivider({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`ornament-divider ${className}`.trim()}
      aria-hidden="true"
      initial={reduce ? false : { opacity: 0, scaleX: 0.55 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 0.78, 0.22, 1] }}
    >
      <span className="od-line" />
      <GirihStar size={22} />
      <span className="od-line" />
    </motion.div>
  )
}

/** Finial that crowns the hero mihrab: star, flanking diamonds and a short rule. */
export function MihrabCrown({ className = '' }: { className?: string }) {
  return (
    <svg className={`mihrab-crown ${className}`.trim()} viewBox="0 0 120 64" width="96" height="51" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <rect x="44" y="10" width="32" height="32" />
        <rect x="44" y="10" width="32" height="32" transform="rotate(45 60 26)" />
        <circle cx="60" cy="26" r="6" />
        <path d="M60 44v16" />
        <path d="M8 56h44M68 56h44" />
        <path d="M24 48l6 8-6 8-6-8zM96 48l6 8-6 8-6-8z" />
      </g>
    </svg>
  )
}

/** Row of pointed arches rising from the bottom edge — the transition from a dark section into the ivory page. */
export function ArchEdge({ className = '' }: { className?: string }) {
  const id = `arch-edge-${useId().replace(/:/g, '')}`
  return (
    <svg className={`arch-edge ${className}`.trim()} width="100%" height="28" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="64" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 28V26C0 14 14 8 32 0c18 8 32 14 32 26v2z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${id})`} />
    </svg>
  )
}
