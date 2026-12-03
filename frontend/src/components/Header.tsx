import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '../data/content'
import { Brand, LinkButton } from './ui'

type HeaderProps = { theme: 'light' | 'dark'; onToggleTheme: () => void; language: 'ar' | 'en'; onToggleLanguage: () => void }

export default function Header({ theme, onToggleTheme, language, onToggleLanguage }: HeaderProps) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const englishNavLabels: Record<string, string> = {
    'الرئيسية': 'Home',
    'عن تسميع': 'About Tasmee',
    'المميزات': 'Features',
    'كيف تعمل المنصة': 'How it works',
    'آراء وتجارب': 'Stories & experiences',
    'تجربة المستخدم': 'User experience',
    'الأسئلة الشائعة': 'Frequently asked questions',
    'تواصل معنا': 'Contact',
  }
  return (
    <header className="header">
      <div className="container nav">
        <Brand />
        <button className="language-toggle" type="button" onClick={onToggleLanguage} lang={language === 'ar' ? 'en' : 'ar'} aria-label={language === 'ar' ? 'Switch to English' : 'Switch to Arabic'} title={language === 'ar' ? 'English' : 'Arabic'} data-i18n-skip>{language === 'ar' ? 'EN' : 'AR'}</button>
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={language === 'en' ? (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode') : (theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن')} aria-pressed={theme === 'dark'} title={language === 'en' ? (theme === 'dark' ? 'Light mode' : 'Dark mode') : (theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن')} data-i18n-skip>
          {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          <span>{language === 'en' ? (theme === 'dark' ? 'Light' : 'Dark') : (theme === 'dark' ? 'فاتح' : 'داكن')}</span>
        </button>
        <nav id="main-nav" className={`nav-links${open ? ' open' : ''}`} aria-label={language === "en" ? "Main navigation" : "التنقل الرئيسي"}>
          {navLinks.map(l => <a key={l.href} href={l.href} onClick={close}>{language === 'en' ? (englishNavLabels[l.label] || l.label) : l.label}</a>)}
          <LinkButton href="#contact" variant="gold" onClick={close}>{language === 'ar' ? 'تعرّف علينا' : 'Discover Tasmee'}</LinkButton>
          <LinkButton href="#contact" variant="ghost" onClick={close}>{language === 'ar' ? 'تواصل معنا' : 'Contact us'}</LinkButton>
        </nav>
        <LinkButton href="#contact" variant="gold">{language === 'ar' ? 'تعرّف علينا' : 'Discover Tasmee'}</LinkButton>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={language === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة')} data-i18n-skip>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
