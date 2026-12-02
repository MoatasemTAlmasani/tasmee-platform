import { useCallback, useEffect, useRef, useState } from 'react'

type IntroProps = {
  onLeave?: () => void
  onComplete: () => void
}

/**
 * The supplied standalone SVG scene is the single source of truth for the intro.
 * It is served from Vite's public directory so its original SVG geometry and
 * timed circular student entrance remain intact in production builds.
 */
export default function Intro({ onComplete, onLeave }: IntroProps) {
  const [leaving, setLeaving] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const callbacks = useRef({ onComplete, onLeave })
  const left = useRef(false)
  callbacks.current = { onComplete, onLeave }

  const leave = useCallback(() => {
    if (left.current) return
    left.current = true
    setLeaving(true)
    callbacks.current.onLeave?.()
    window.setTimeout(() => callbacks.current.onComplete(), 650)
  }, [])

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      if (event.source !== frameRef.current?.contentWindow) return
      if (event.data?.type === 'TASMEE_INTRO_ENTER') leave()
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [leave])

  return (
    <section
      className={'intro-screen' + (leaving ? ' intro-screen-leaving' : '')}
      aria-label="مقدمة تسميع"
      aria-live="polite"
    >
      <iframe
        ref={frameRef}
        className="tasmee-cinematic-intro"
        src={`${import.meta.env.BASE_URL}tasmee-intro.html?v=20261202`}
        loading="eager"
        title="المقدمة السينمائية لمنصة تسميع"
        allow="autoplay"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, display: 'block' }}
      />
      <button type="button" className="intro-skip" onClick={leave} aria-label="تخطي المقدمة">
        تخطّي
      </button>
    </section>
  )
}
