import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Privacy from './components/Privacy'
import { About, Audience, Contact, Faq, Features, Journey, Modules, Parents, Programs, Testimonials } from './components/Sections'
import RoleExperiences from './components/RoleExperiences'
import Intro from './components/Intro'
import LoginPage from './components/LoginPage'
import { applyLanguage, type Language } from './i18n'

const HOME_TITLE = document.title
const isPrivacy = () => window.location.hash === '#privacy'
const isLogin = () => window.location.hash === '#login'

export default function App() {
  const [privacy, setPrivacy] = useState(isPrivacy())
  const [login, setLogin] = useState(isLogin())
  const [showIntro, setShowIntro] = useState(true)
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('tasmee-language') === 'en' ? 'en' : 'ar')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('tasmee-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('tasmee-language', language)
    document.title = language === 'ar' ? (privacy ? 'سياسة الخصوصية | تسميع TASMEE’' : login ? 'تسجيل الدخول | تسميع TASMEE’' : HOME_TITLE) : (privacy ? 'Privacy Policy | Tasmee’' : login ? 'Sign in | Tasmee’' : 'Tasmee’ | Quranic Institutions & Circles Platform')
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'ar' ? 'تسميع منصة رقمية لإدارة المؤسسات والمراكز القرآنية والحلقات ومتابعة الحفظ والمراجعة والتسميع.' : 'Tasmee is a digital platform for Quranic institutions and centers to organize learning circles and track memorization, revision, and recitation.')
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'ar' ? 'ar_AR' : 'en_US')
    const root = document.querySelector<HTMLElement>('#root')
    if (root) applyLanguage(root, language)
    const observer = root ? new MutationObserver(() => applyLanguage(root, language)) : null
    if (root && observer) observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] })
    return () => observer?.disconnect()
  }, [language, privacy, login])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tasmee-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    const onHash = () => { setPrivacy(isPrivacy()); setLogin(isLogin()) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      '.section-head, .section .split > *, .section .grid > *, .experience-card, .feature-band, .steps > li, .journey-card, .mission-card, .testimonial-card, .contact-grid > *, .hero-values'
    ))

    // Apply the reveal class only after collecting the rendered elements. If the
    // browser lacks IntersectionObserver, reveal everything instead of hiding it.
    targets.forEach((target) => target.classList.add('scroll-reveal'))
    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.06, rootMargin: '0px 0px 0px 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (privacy || login || !id) window.scrollTo(0, 0)
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [privacy, login])

  return (
    <>
      {!privacy && !login && showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      <div className={`site-shell${login ? ' login-shell' : ''}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <a className="skip" href={privacy ? '#privacy-page' : login ? '#login-form' : '#about'}>تخطّ إلى المحتوى</a>
      {login ? <LoginPage theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} language={language} onToggleLanguage={() => setLanguage(current => current === 'ar' ? 'en' : 'ar')} /> : <>
      <Header theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} language={language} onToggleLanguage={() => setLanguage(current => current === 'ar' ? 'en' : 'ar')} />
      {privacy ? <Privacy /> : (
        <main>
          <Hero />
          <About />
          <Features />
          <Journey />
          <Testimonials />
          <RoleExperiences />
          <Programs />
          <Parents />
          <Modules />
          <Audience />
          <Faq />
          <Contact />
        </main>
      )}
      <Footer />
      </>}
      </div>
    </>
  )
}
