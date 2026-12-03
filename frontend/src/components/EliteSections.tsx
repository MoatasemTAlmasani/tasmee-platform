import { useState } from 'react'
import { ChevronDown, Heart, Quote, Target } from 'lucide-react'
import { audiences, faqs, features, modules, programs } from '../data/content'
import { GirihStar, OrnamentDivider } from './Ornaments'
import { Section } from './ui'

/*
 * Redesigned sections for the Mihrab & Light identity. Every string below is identical to the
 * previous Sections.tsx (so the DOM-based Arabic→English dictionary in i18n.ts keeps working) and all
 * data still comes from data/content.ts. Only structure and presentation changed.
 */

const num = (index: number) => String(index + 1).padStart(2, '0')

export function About({ language }: { language: 'ar' | 'en' }) {
  const en = language === 'en'
  return (
    <Section id="about" tone="sand" title="رؤية ورسالة تنطلق من خدمة القرآن." text="نؤمن أن التقنية حين تُسخّر لخدمة القرآن وأهله، تصبح وسيلة لتيسير العمل وتعزيز العناية بالتعلّم والمتابعة.">
      <div className="mission-grid">
        <article className="mission-card">
          <span className="mission-icon"><Target size={28} aria-hidden="true" /></span>
          <div><small>رؤيتنا</small><h3>بيئة قرآنية أكثر ترابطاً وتنظيماً.</h3></div>
          <p>أن تكون تسميع مساحة رقمية موثوقة تجمع المؤسسات والحلقات والمعلمين والطلاب في تجربة واضحة، تحفظ للرحلة التعليمية قيمتها وتمنحها أدوات تنظيم عصرية.</p>
        </article>
        <article className="mission-card">
          <span className="mission-icon"><Heart size={28} aria-hidden="true" /></span>
          <div><small>رسالتنا</small><h3>تيسير خدمة القرآن بعناية وإتقان.</h3></div>
          <p>تمكين المؤسسات القرآنية من تنظيم أعمالها ومتابعة طلابها، وتقريب التواصل بين الإدارة والمعلم وولي الأمر، مع جعل التقنية خادمة للهدف لا بديلاً عن دور الإنسان.</p>
        </article>
      </div>
      <figure className="mission-verse">
        <GirihStar className="verse-star" size={30} />
        <blockquote className="verse-ar" lang="ar" dir="rtl" data-i18n-skip>﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾</blockquote>
        {en && <p className="verse-tr" lang="en" dir="ltr" data-i18n-skip>And recite the Qur’an with measured recitation.</p>}
        <figcaption>سورة المزمل · ٤</figcaption>
      </figure>
    </Section>
  )
}

export function Features() {
  return (
    <Section id="features" tone="ivory" title="كل ما تحتاجه المؤسسة، في مساحة واحدة." text="أدوات مترابطة صُممت لتقليل تشتت العمل اليومي، وتسهيل الوصول إلى المعلومات، ودعم المتابعة من الإدارة إلى الحلقة.">
      <div className="grid features-bento">
        {features.map(({ icon: I, title, text }, i) => (
          <article className="feature-tile" key={title}>
            <span className="tile-index" aria-hidden="true">{num(i)}</span>
            <span className="tile-arch"><I size={24} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Programs() {
  return (
    <Section id="programs" tone="emerald" title="من التأسيس إلى الإتقان، مسارات تراعي اختلاف المتعلمين." text="استلهمنا من تنوع برامج التعليم القرآني والعربي أهمية أن تكون البرامج واضحة، متدرجة، وقابلة للتنظيم بحسب العمر والمستوى والهدف التعليمي.">
      <div className="grid program-path">
        {programs.map(({ icon: I, tag, title, text }, i) => (
          <article className="program-node" key={title}>
            <span className="program-num" aria-hidden="true">{num(i)}</span>
            <span className="program-icon"><I size={22} aria-hidden="true" /></span>
            <div><small>{tag}</small><h3>{title}</h3><p>{text}</p></div>
          </article>
        ))}
      </div>
      <p className="note">هذه مسارات تستهدف المنصة تنظيمها، وتُفعَّل بحسب البرامج التي تقدمها كل مؤسسة فعلياً.</p>
    </Section>
  )
}

export function Modules() {
  return (
    <Section id="modules" tone="sand" title="منظومة متكاملة تغطي رحلة المؤسسة." text="مجالات وظيفية مترابطة تشكل أساس إدارة العمل القرآني، مع قابلية التوسع بحسب احتياجات المؤسسة ومراحل التطوير.">
      <div className="grid modules-ledger">
        {modules.map(({ icon: I, title, text }, i) => (
          <article className="module-row" key={title}>
            <span className="module-num" aria-hidden="true">{num(i)}</span>
            <I size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="note">من الهيكل الإداري إلى تفاصيل الحلقة — بنية قابلة للتوسع.</p>
    </Section>
  )
}

export function Audience() {
  return (
    <Section id="audience" tone="emerald" title="تختلف الأدوار، وتتكامل الجهود." text="تراعي تسميع تعدد المسؤوليات داخل المؤسسة القرآنية، وتستهدف أن يحصل كل طرف على تجربة تناسب طبيعة عمله.">
      <div className="grid audience-arches">
        {audiences.map(({ icon: I, title, text }) => (
          <article className="audience-arch" key={title}>
            <span className="audience-icon"><I size={24} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Testimonials() {
  const values = [
    { title: 'وضوح في الإدارة', text: 'صورة أقرب للمؤسسة وفروعها وحلقاتها، ومعلومات تساعد على ترتيب الأولويات.' },
    { title: 'سهولة في المتابعة', text: 'مساحة منظمة للمعلم لمتابعة طلابه وتوثيق رحلة الحفظ والمراجعة.' },
    { title: 'رحلة تعليمية أوضح', text: 'متابعة مفهومة تساعد الطالب وولي الأمر على معرفة الخطوات والإنجاز.' },
  ]
  return (
    <Section id="testimonials" tone="ivory" title="تجربة نبنيها بثقة، ونطوّرها بالاستماع." text="نؤمن أن أفضل تطوير يبدأ من احتياجات الميدان؛ لذلك نضع تجربة الإدارة والمعلم والطالب وولي الأمر في صميم اهتمامنا.">
      <div className="testimonial-grid">
        {values.map((item, index) => (
          <article className="testimonial-card" key={item.title}>
            <Quote className="testimonial-quote" size={25} aria-hidden="true" />
            <h3>{item.title}</h3><p>{item.text}</p>
            <span className="testimonial-role">{['لإدارة المؤسسة', 'للمعلم والمشرف', 'للطالب وولي الأمر'][index]}</span>
          </article>
        ))}
      </div>
      <p className="testimonial-note">هذه المبادئ تصف التجربة التي تسعى تسميع إلى تقديمها، وليست اقتباسات أو تقييمات منشورة من مستخدمين.</p>
    </Section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section tone-ivory faq-section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <header className="section-head faq-head">
          <OrnamentDivider />
          <h2 id="faq-title">هل لديك سؤال عن تسميع؟</h2>
          <p>إجابات تساعدك على تكوين صورة أوضح عن المنصة وفكرتها والفئات التي تخدمها.</p>
          <p className="faq-mark"><Quote size={18} aria-hidden="true" /> التقنية وسيلة، والعناية بالقرآن هي الغاية.</p>
        </header>
        <div className="faq">
          {faqs.map((f, i) => {
            const on = open === i
            return (
              <div className={`faq-item${on ? ' on' : ''}`} key={f.q}>
                <h3><button id={`q${i}`} aria-expanded={on} aria-controls={`a${i}`} onClick={() => setOpen(on ? -1 : i)}><span>{f.q}</span><ChevronDown size={20} aria-hidden="true" /></button></h3>
                <div className="faq-panel" id={`a${i}`} role="region" aria-labelledby={`q${i}`}><div><p>{f.a}</p></div></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
