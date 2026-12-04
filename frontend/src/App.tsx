import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import EliteHero from './components/EliteHero'
import Footer from './components/Footer'
import Privacy from './components/Privacy'
import { Contact, Journey } from './components/Sections'
import { About, Faq, Programs } from './components/EliteSections'
import AICompanion from './components/AICompanion'
import RoleExperiences from './components/RoleExperiences'
import Intro from './components/Intro'
import PremiumShowcase from './components/PremiumShowcase'
import FeatureCatalog from './components/FeatureCatalog'
import VerseDivider from './components/VerseDivider'
import AudiencePaths from './components/AudiencePaths'
import FloatingMotes from './components/FloatingMotes'
import BackToTop from './components/BackToTop'
import AIAssistantFab from './components/AIAssistantFab'
import HeroPointerParallax from './components/HeroPointerParallax'
import { applyLanguage, type Language } from './i18n'
import { useScrollReveal } from './useScrollReveal'

const HOME_TITLE = document.title
const isPrivacy = () => window.location.hash === '#privacy'

/** playing: intro only · leaving: intro fades out over the mounted site · done: intro removed */
type IntroPhase = 'playing' | 'leaving' | 'done'

export default function App() {
  const [privacy, setPrivacy] = useState(isPrivacy())
  const [introPhase, setIntroPhase] = useState<IntroPhase>('playing')
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('tasmee-language') === 'en' ? 'en' : 'ar')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('tasmee-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const siteVisible = privacy || introPhase !== 'playing'
  const introVisible = !privacy && introPhase !== 'done'
  const handleIntroLeave = useCallback(() => setIntroPhase(phase => phase === 'playing' ? 'leaving' : phase), [])
  const handleIntroDone = useCallback(() => setIntroPhase('done'), [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('tasmee-language', language)
    document.title = language === 'ar' ? (privacy ? 'سياسة الخصوصية | تسميع TASMEE’' : HOME_TITLE) : (privacy ? 'Privacy Policy | Tasmee’' : 'Tasmee’ | Qur’an Learning, Circles & Institutions Platform')
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'ar' ? 'تسميع منصة رقمية لتعلّم القرآن ومتابعة الحفظ والمراجعة والتسميع: يستخدمها الطالب بمفرده أو ضمن حلقة، وتنظّم المعلمين والمؤسسات والحلقات القرآنية.' : 'Tasmee is a digital platform for learning the Qur’an and tracking memorization, revision, and recitation—used by independent learners, circle students, teachers, and institutions.')
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'ar' ? 'ar_AR' : 'en_US')
    const root = document.querySelector<HTMLElement>('#root')
    if (root) applyLanguage(root, language)
    const observer = root ? new MutationObserver(() => applyLanguage(root, language)) : null
    if (root && observer) observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] })
    return () => observer?.disconnect()
  }, [language, privacy])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tasmee-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    const onHash = () => setPrivacy(isPrivacy())
    if (window.location.hash === '#login') window.history.replaceState(null, '', window.location.pathname + window.location.search)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Fade + slide reveal for sections and cards (Framer Motion), only on the home page.
  useScrollReveal(siteVisible && !privacy)

  useEffect(() => {
    if (!siteVisible) return
    const id = window.location.hash.slice(1)
    if (privacy || !id || id === 'login') window.scrollTo(0, 0)
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [privacy, siteVisible])

  const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light')
  const toggleLanguage = () => setLanguage(current => current === 'ar' ? 'en' : 'ar')

  // The intro plays first. When it starts fading, the site is already mounted underneath,
  // so the hero entrance begins while the intro dissolves (no blank flash in between).
  return (
    <MotionConfig reducedMotion="user">
      {siteVisible && (
        <div className="site-shell" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <div className="spiritual-atmosphere" aria-hidden="true">
            <span className="atmosphere-orbit orbit-top" />
            <span className="atmosphere-orbit orbit-bottom" />
            <span className="atmosphere-light light-one" />
            <span className="atmosphere-light light-two" />
            <span className="atmosphere-light light-three" />
            <span className="atmosphere-light light-four" />
          </div>
          {!privacy && <FloatingMotes />}
          <a className="skip" href={privacy ? '#privacy-page' : '#about'}>{language === 'en' ? 'Skip to content' : 'تخطّ إلى المحتوى'}</a>
          <Header theme={theme} onToggleTheme={toggleTheme} language={language} onToggleLanguage={toggleLanguage} page={privacy ? 'privacy' : 'home'} />
          {privacy ? <Privacy /> : (
            <main>
              <HeroPointerParallax />
              <EliteHero language={language} />
              <VerseDivider language={language} kind="verse" />
              <AudiencePaths language={language} />
              <PremiumShowcase language={language} />
              <About language={language} />
              <Journey />
              <FeatureCatalog language={language} />
              <Programs />
              <RoleExperiences />
              <AICompanion language={language} />
              <Faq language={language} />
              <VerseDivider language={language} kind="hadith" />
              <Contact />
            </main>
          )}
          <Footer language={language} />
          {!privacy && <BackToTop language={language} />}
          {!privacy && <AIAssistantFab language={language} />}
        </div>
      )}
      {introVisible && <Intro onLeave={handleIntroLeave} onComplete={handleIntroDone} />}
    </MotionConfig>
  )
}
