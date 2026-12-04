import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const EASE: [number, number, number, number] = [0.16, 0.78, 0.22, 1]

/** A quiet back-to-top button whose gold ring fills as the visitor reads down the page. */
export default function BackToTop({ language }: { language: 'ar' | 'en' }) {
  const [visible, setVisible] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const label = language === 'en' ? 'Back to top' : 'العودة إلى الأعلى'
  const goTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <motion.button
      type="button"
      className="back-to-top"
      aria-label={label}
      title={label}
      data-i18n-skip
      tabIndex={visible ? 0 : -1}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16, scale: visible ? 1 : 0.9 }}
      transition={{ duration: 0.4, ease: EASE }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      onClick={goTop}
    >
      <svg className="btt-svg" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="btt-track" cx="24" cy="24" r="21" />
        <motion.circle className="btt-ring" cx="24" cy="24" r="21" style={{ pathLength: scrollYProgress }} />
      </svg>
      <ArrowUp size={18} aria-hidden="true" />
    </motion.button>
  )
}
