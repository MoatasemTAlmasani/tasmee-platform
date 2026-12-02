import { useCallback, useEffect, useRef, useState } from 'react'
import { BookOpen } from 'lucide-react'
import IntroScene, { INTRO_SCENE_MS } from './IntroScene'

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
  const timers = useRef<number[]>([])
  const left = useRef(false)

  const leave = useCallback((finishDelay: number) => {
    if (left.current) return
    left.current = true
    setLeaving(true)
    callbacks.current.onLeave?.()
    timers.current.push(window.setTimeout(() => callbacks.current.onComplete(), finishDelay))
  }, [])

  useEffect(() => {
    // The sheikh walks in, the students take their places around him, a short pause,
    // then the intro fades out while the site fades in underneath.
    left.current = false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timers.current.push(window.setTimeout(() => leave(reducedMotion ? 200 : 650), reducedMotion ? 900 : INTRO_SCENE_MS + 650))
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
      timers.current = []
    }
  }, [leave])

  return (
    <section className={'intro-screen' + (leaving ? ' intro-screen-leaving' : '')} aria-label="مرحباً بك في تسميع" aria-live="polite">
      <button type="button" className="intro-skip" onClick={() => leave(650)} aria-label="تخطي المقدمة">تخطّي</button>
      <div className="intro-content">
        <div className="intro-brand"><span className="intro-brand-mark"><BookOpen size={23}/></span><span>تسميع</span></div>
        <p className="intro-kicker">على مائدة القرآن نلتقي</p>
        <IntroScene />
        <div className="intro-progress" role="progressbar" aria-label="جاري تجهيز الحلقة" aria-valuemin={0} aria-valuemax={100}>
          <span className="intro-progress-track"><i /></span>
          <span className="intro-progress-label">نهيّئ لك مجلساً مع القرآن</span>
        </div>
        <p className="intro-subtitle">حلقةٌ تجمع القلوب على كتاب الله</p>
      </div>
    </section>
  )
}
