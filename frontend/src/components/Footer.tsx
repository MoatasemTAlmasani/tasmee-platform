import { CONTACT_EMAIL } from '../data/content'
import { Brand } from './ui'

const col1 = [['عن المنصة', '#about'], ['البرامج والمسارات', '#programs'], ['المميزات', '#features'], ['المكونات', '#modules'], ['الأسئلة الشائعة', '#faq']]
const col2 = [['المستفيدون', '#audience'], ['آلية العمل', '#journey'], ['الرؤية التقنية', '#vision'], ['تواصل معنا', '#contact']]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-about"><Brand plate /><p>تسميع منصة رقمية تهدف إلى تنظيم المؤسسات والمراكز القرآنية، وإدارة الحلقات، ومتابعة الحفظ والمراجعة والتسميع.</p></div>
        <nav aria-label="استكشف تسميع"><b>استكشف تسميع</b>{col1.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <nav aria-label="مجالات المنصة"><b>مجالات المنصة</b>{col2.map(([t, h]) => <a key={h} href={h}>{t}</a>)}<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} تسميع TASMEE’. جميع الحقوق محفوظة.</span><a href="#home">العودة للأعلى</a></div>
    </footer>
  )
}
