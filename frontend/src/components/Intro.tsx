import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { QuranCircleScene } from './Hero'

type IntroProps = { onComplete: () => void }

export default function Intro({ onComplete }: IntroProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const enterTimer = window.setTimeout(() => setLeaving(true), 2000)
    const finishTimer = window.setTimeout(onComplete, 2420)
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
        <p className="intro-subtitle">حلقةٌ تجمع القلوب على كتاب الله</p>
      </div>
    </section>
  )
}
