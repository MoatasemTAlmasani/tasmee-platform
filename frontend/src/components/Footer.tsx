import { ArrowUp } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/content'
import { Brand } from './ui'

const col1 = [['عن تسميع', '#about'], ['المميزات', '#features'], ['كيف تعمل المنصة', '#journey'], ['آراء وتجارب', '#testimonials'], ['الأسئلة الشائعة', '#faq']]
const col2 = [['الفئات المستفيدة', '#audience'], ['تجربة المستخدم', '#experiences'], ['تواصل معنا', '#contact'], ['سياسة الخصوصية', '#privacy']]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-about"><Brand onDark /><p>تسميع مساحة رقمية تُقرّب القلوب من القرآن، وتعين المؤسسات والمعلمين على تنظيم رحلة الحفظ والمراجعة والتسميع بعناية.</p></div>
        <nav aria-label="استكشف تسميع"><b>استكشف تسميع</b>{col1.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <nav aria-label="مجالات المنصة"><b>مجالات المنصة</b>{col2.map(([t, h]) => <a key={h} href={h}>{t}</a>)}<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} تسميع TASMEE’. جميع الحقوق محفوظة.</span><a className="to-top" href="#home" aria-label="العودة إلى أعلى الصفحة" title="العودة إلى الأعلى"><ArrowUp size={20} aria-hidden="true" /></a></div>
    </footer>
  )
}
