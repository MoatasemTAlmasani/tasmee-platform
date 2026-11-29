import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import { About, Audience, Contact, Faq, Features, Journey, Modules, Parents, Programs, Vision } from './components/Sections'

export default function App() {
  return (
    <div className="site-shell" dir="rtl">
      <a className="skip" href="#about">تخطّ إلى المحتوى</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Programs />
        <Parents />
        <Modules />
        <Audience />
        <Journey />
        <Vision />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
