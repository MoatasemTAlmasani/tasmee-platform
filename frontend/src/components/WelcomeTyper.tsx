import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

type Lang = 'ar' | 'en'

const TEXT: Record<Lang, string> = {
  ar: 'مرحباً بك في منصة تسميع الرقمية',
  en: 'Welcome to the Tasmee digital platform',
}

const readLang = (): Lang => (document.documentElement.lang === 'en' ? 'en' : 'ar')

/** Splits text into typing steps, keeping Arabic diacritics attached to the letter they belong to. */
function clusters(text: string): string[] {
  const out: string[] = []
  for (const ch of Array.from(text)) {
    const code = ch.charCodeAt(0)
    const isMark = (code >= 0x064b && code <= 0x065f) || code === 0x0670
    if (isMark && out.length) out[out.length - 1] += ch
    else out.push(ch)
  }
  return out
}

/**
 * The welcome line, typed one letter after another inside the mihrab arch.
 * Follows the page language, shows the full line at once for reduced motion, and reserves its final
 * size from the start (an invisible copy) so nothing jumps while it types.
 */
export default function WelcomeTyper() {
  const reduceMotion = useReducedMotion()
  const [lang, setLang] = useState<Lang>(readLang)
  const [count, setCount] = useState(0)
  const parts = useMemo(() => clusters(TEXT[lang]), [lang])

  useEffect(() => {
    const observer = new MutationObserver(() => setLang(readLang()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      setCount(parts.length)
      return
    }
    setCount(0)
    let step = 0
    let interval = 0
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        step += 1
        setCount(step)
        if (step >= parts.length) window.clearInterval(interval)
      }, 95)
    }, 1100)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [parts, reduceMotion])

  return (
    <div className="welcome-typer" data-i18n-skip>
      <p className="welcome-typer-text" lang={lang}>
        <span className="sr-only">{TEXT[lang]}</span>
        <span className="welcome-ghost" aria-hidden="true">{TEXT[lang]}</span>
        <span className="welcome-live" aria-hidden="true">
          {parts.slice(0, count).join('')}
          <i className="typed-caret" />
        </span>
      </p>
    </div>
  )
}
