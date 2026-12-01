import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Privacy from './components/Privacy'
import { About, Audience, Contact, Faq, Features, Journey, Modules, Parents, Programs } from './components/Sections'
import RoleExperiences from './components/RoleExperiences'
import Intro from './components/Intro'

const HOME_TITLE = document.title
const isPrivacy = () => window.location.hash === '#privacy'

export default function App() {
  const [privacy, setPrivacy] = useState(isPrivacy())
  const [showIntro, setShowIntro] = useState(true)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('tasmee-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tasmee-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    const onHash = () => setPrivacy(isPrivacy())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = document.querySelectorAll<HTMLElement>(
      '.section-head, .section .split > *, .section .grid > *, .experience-card, .feature-band, .steps > li, .contact-grid > *, .hero-values'
    )
    if (reduceMotion || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    targets.forEach((target) => {
      target.classList.add('scroll-reveal')
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.title = privacy ? 'سياسة الخصوصية | تسميع TASMEE’' : HOME_TITLE
    const id = window.location.hash.slice(1)
    if (privacy || !id) window.scrollTo(0, 0)
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [privacy])

  return (
    <>
      {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      <div className="site-shell" dir="rtl">
      <a className="skip" href={privacy ? '#privacy-page' : '#about'}>تخطّ إلى المحتوى</a>
      <Header theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} />
      {privacy ? <Privacy /> : (
        <main>
          <Hero />
          <About />
          <Features />
          <RoleExperiences />
          <Programs />
          <Parents />
          <Modules />
          <Audience />
          <Journey />
          <Faq />
          <Contact />
        </main>
      )}
      <Footer />
      </div>
    </>
  )
}
