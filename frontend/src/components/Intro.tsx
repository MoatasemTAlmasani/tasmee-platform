import { useEffect, useRef, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { QuranCircleScene } from './Hero'

type IntroProps = {
  /** Called when the intro starts fading out; the site is mounted underneath so it cross-fades in. */
  onLeave?: () => void
  /** Called when the intro has fully faded and can be removed. */
  onComplete: () => void
}

export default function Intro({ onComplete, onLeave }: IntroProps) {
  const [leaving, setLeaving] = useState(false)
  const callbacks = useRef({ onComplete, onLeave })
  callbacks.current = { onComplete, onLeave }

  useEffect(() => {
    // The entrance sequence (five students, then the teacher) finishes at about 2.7s and the
    // progress bar at 2.8s. Hold briefly, then fade out while the site fades in underneath.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveAt = reducedMotion ? 900 : 2900
    const finishAt = leaveAt + (reducedMotion ? 200 : 650)
    const enterTimer = window.setTimeout(() => {
      setLeaving(true)
      callbacks.current.onLeave?.()
    }, leaveAt)
    const finishTimer = window.setTimeout(() => callbacks.current.onComplete(), finishAt)
    return () => {
      window.clearTimeout(enterTimer)
      window.clearTimeout(finishTimer)
    }
  }, [])

  return (
    <section className={'intro-screen' + (leaving ? ' intro-screen-leaving' : '')} aria-label="مرحباً بك في تسميع" aria-live="polite">
      <div className="intro-content">
        <div className="intro-brand"><span className="intro-brand-mark"><BookOpen size={23}/></span><span>تسميع</span></div>
        <p className="intro-kicker">على مائدة القرآن نلتقي</p>
        <QuranCircleScene />
        <div className="intro-progress" role="progressbar" aria-label="جاري تجهيز الحلقة" aria-valuemin={0} aria-valuemax={100}>
          <span className="intro-progress-track"><i /></span>
          <span className="intro-progress-label">نهيّئ لك مجلساً مع القرآن</span>
        </div>
        <p className="intro-subtitle">حلقةٌ تجمع القلوب على كتاب الله</p>
      </div>
    </section>
  )
}
