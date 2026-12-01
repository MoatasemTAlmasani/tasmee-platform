import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { QuranCircleScene } from './Hero'

type IntroProps = { onComplete: () => void }

export default function Intro({ onComplete }: IntroProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // The full entrance sequence includes five students and the teacher. Keep the
    // intro mounted until every character has completed its movement.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveAt = reducedMotion ? 1200 : 5000
    const finishAt = reducedMotion ? 1550 : 5450
    const enterTimer = window.setTimeout(() => setLeaving(true), leaveAt)
    const finishTimer = window.setTimeout(onComplete, finishAt)
    return () => {
      window.clearTimeout(enterTimer)
      window.clearTimeout(finishTimer)
    }
  }, [onComplete])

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
