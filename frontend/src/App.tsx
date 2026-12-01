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

  useEffect(() => {
    const onHash = () => setPrivacy(isPrivacy())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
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
      <Header />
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
