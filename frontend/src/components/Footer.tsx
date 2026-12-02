import { ArrowUp } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/content'
import { Brand } from './ui'

const col1 = [['عن تسميع', '#about'], ['المميزات', '#features'], ['كيف تعمل المنصة', '#journey'], ['آراء وتجارب', '#testimonials'], ['الأسئلة الشائعة', '#faq']]
const col2 = [['الفئات المستفيدة', '#audience'], ['تجربة المستخدم', '#experiences'], ['تواصل معنا', '#contact'], ['سياسة الخصوصية', '#privacy']]

type FooterProps = { language: 'ar' | 'en' }

export default function Footer({ language }: FooterProps) {
  const en = language === 'en'
  const col1 = en
    ? [['About Tasmee', '#about'], ['Features', '#features'], ['How it works', '#journey'], ['Stories & experiences', '#testimonials'], ['Frequently asked questions', '#faq']]
    : [['عن تسميع', '#about'], ['المميزات', '#features'], ['كيف تعمل المنصة', '#journey'], ['آراء وتجارب', '#testimonials'], ['الأسئلة الشائعة', '#faq']]
  const col2 = en
    ? [['Target audiences', '#audience'], ['User experience', '#experiences'], ['Contact us', '#contact'], ['Privacy policy', '#privacy']]
    : [['الفئات المستهدفة', '#audience'], ['تجربة المستخدم', '#experiences'], ['تواصل معنا', '#contact'], ['سياسة الخصوصية', '#privacy']]
  const about = en
    ? 'Tasmee is a digital space that brings hearts closer to the Qur’an and helps institutions and teachers organize memorization, revision, and recitation with care.'
    : 'تسميع مساحة رقمية تُقرّب القلوب من القرآن، وتعين المؤسسات والمعلمين على تنظيم رحلة الحفظ والمراجعة والتسميع بعناية.'
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-about"><Brand onDark /><p>{about}</p></div>
        <nav aria-label={en ? "Explore Tasmee" : "استكشف تسميع"}><b>{en ? "Explore Tasmee" : "استكشف تسميع"}</b>{col1.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <nav aria-label={en ? "Platform links" : "مجالات المنصة"}><b>{en ? "Platform links" : "مجالات المنصة"}</b>{col2.map(([t, h]) => <a key={h} href={h}>{t}</a>)}<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} TASMEE’. {en ? "All rights reserved." : "جميع الحقوق محفوظة."}</span><a className="to-top" href="#home" aria-label={en ? "Back to top" : "العودة إلى أعلى الصفحة"} title={en ? "Back to top" : "العودة إلى الأعلى"}><ArrowUp size={20} aria-hidden="true" /></a></div>
    </footer>
  )
}
