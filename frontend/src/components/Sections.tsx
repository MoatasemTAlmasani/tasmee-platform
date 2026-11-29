import { useState } from 'react'
import { ArrowLeft, CalendarCheck, Check, ChevronDown, Mail, Quote } from 'lucide-react'
import { audiences, CONTACT_EMAIL, faqs, features, modules, programs, steps } from '../data/content'
import { LOGO, Section } from './ui'

export function About() {
  return (
    <section id="about" className="section tone-ivory" aria-labelledby="about-title">
      <div className="container split">
        <div className="prose">
          <h2 id="about-title">نجمع التفاصيل لنصنع صورة أوضح.</h2>
          <p>تدير المؤسسات القرآنية عملاً يومياً مليئاً بالتفاصيل: فروع وحلقات، معلمون وطلاب، حضور وغياب، حفظ ومراجعة وتسميع. وعندما تتوزع هذه التفاصيل بين وسائل متعددة، تصبح المتابعة أصعب وتتشتت الصورة.</p>
          <p>تأتي تسميع لتقريب هذه الجوانب ضمن منظومة رقمية واحدة؛ تساعد الإدارة على التنظيم، والمشرف على المتابعة، والمعلم على توثيق رحلة طلابه، مع إبقاء الهدف الأسمى حاضراً: خدمة القرآن وأهله.</p>
          <a className="text-link" href="#modules">تعرّف على مكونات المنصة <ArrowLeft size={16} aria-hidden="true" /></a>
        </div>
        <figure className="verse">
          <figcaption>آية ورسالة</figcaption>
          <blockquote lang="ar">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</blockquote>
          <small>سورة المزمل · ٤</small>
        </figure>
      </div>
    </section>
  )
}

export function Programs() {
  return (
    <Section id="programs" tone="mist" title="من التأسيس إلى الإتقان، مسارات تراعي اختلاف المتعلمين." text="استلهمنا من تنوع برامج التعليم القرآني والعربي أهمية أن تكون البرامج واضحة، متدرجة، وقابلة للتنظيم بحسب العمر والمستوى والهدف التعليمي.">
      <div className="grid g3">
        {programs.map(({ icon: I, tag, title, text }) => (
          <article className="card" key={title}><span className="icon"><I size={22} aria-hidden="true" /></span><small>{tag}</small><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <p className="note">هذه مسارات تستهدف المنصة تنظيمها، وتُفعَّل بحسب البرامج التي تقدمها كل مؤسسة فعلياً.</p>
    </Section>
  )
}

export function Parents() {
  return (
    <section className="section tone-ivory" aria-labelledby="parents-title">
      <div className="container split">
        <div className="prose">
          <h2 id="parents-title">المعلم يوجّه، والأسرة تتابع، والطالب يتقدم.</h2>
          <p>نجاح الرحلة التعليمية يحتاج إلى وضوح الأدوار والتواصل المستمر. لذلك تتجه تسميع إلى تنظيم العلاقة بين المؤسسة والمعلم والطالب وولي الأمر، وتقديم صورة متابعة مفهومة عن الانتظام والتقدم.</p>
          <ul className="checks">
            {['خطة وأهداف تعليمية واضحة', 'متابعة الحضور والتقدم', 'ملاحظات وتقييمات مرتبطة بالطالب'].map(t => <li key={t}><Check size={18} aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
        <div className="student" role="img" aria-label="تصور توضيحي لملخص رحلة طالب، وليس سجلاً حقيقياً">
          <div className="student-head"><b>ملخص رحلة الطالب</b><span>نموذج توضيحي</span></div>
          <div className="meter"><span>الحفظ الجديد</span><b>متابعة دورية</b></div><div className="track"><i style={{ width: '72%' }} /></div>
          <div className="meter"><span>المراجعة</span><b>خطة مستمرة</b></div><div className="track"><i style={{ width: '58%' }} /></div>
          <div className="reminder"><CalendarCheck size={20} aria-hidden="true" /><span><b>موعد المتابعة القادمة</b><small>يُحدد وفق جدول الحلقة</small></span></div>
          <small className="disclaimer">تصور واجهة توضيحي، وليس سجلاً لطالب حقيقي.</small>
        </div>
      </div>
    </section>
  )
}

export function Features() {
  return (
    <Section id="features" tone="mist" title="كل ما تحتاجه المؤسسة، في مساحة واحدة." text="أدوات مترابطة صُممت لتقليل تشتت العمل اليومي، وتسهيل الوصول إلى المعلومات، ودعم المتابعة من الإدارة إلى الحلقة.">
      <div className="grid g3">
        {features.map(({ icon: I, title, text }) => <article className="card" key={title}><span className="icon"><I size={22} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </Section>
  )
}

export function Modules() {
  return (
    <Section id="modules" tone="ivory" title="منظومة متكاملة تغطي رحلة المؤسسة." text="مجالات وظيفية مترابطة تشكل أساس إدارة العمل القرآني، مع قابلية التوسع بحسب احتياجات المؤسسة ومراحل التطوير.">
      <div className="grid g4 ruled">
        {modules.map(({ icon: I, title, text }) => <article className="cell" key={title}><I size={22} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <p className="note">من الهيكل الإداري إلى تفاصيل الحلقة — بنية قابلة للتوسع.</p>
    </Section>
  )
}

export function Audience() {
  return (
    <Section id="audience" tone="mist" title="تختلف الأدوار، وتتكامل الجهود." text="تراعي تسميع تعدد المسؤوليات داخل المؤسسة القرآنية، وتستهدف أن يحصل كل طرف على تجربة تناسب طبيعة عمله.">
      <div className="grid g3">
        {audiences.map(({ icon: I, title, text }) => <article className="card role" key={title}><span className="icon round"><I size={22} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </Section>
  )
}

export function Journey() {
  return (
    <Section id="journey" tone="ivory" title="خطوات واضحة، وأثر ممتد." text="تبدأ رحلة المؤسسة من التهيئة والتنظيم، ثم تنتقل إلى المتابعة اليومية وقراءة النتائج.">
      <ol className="steps">
        {steps.map((s, i) => <li key={s.title}><span className="num" aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
      </ol>
    </Section>
  )
}

export function Vision() {
  return (
    <section id="vision" className="vision" aria-labelledby="vision-title">
      <div className="container vision-grid">
        <div>
          <h2 id="vision-title">تجربة اليوم، وقابلية الغد.</h2>
          <p>يعتمد المشروع على Laravel في الخلفية، وReact مع TypeScript في الواجهة، بما يهيئ أساساً منظماً للخدمات والبيانات والتكامل عبر واجهات API، مع توجه لربط تطبيق Android مستقبلاً.</p>
          <small>تُفعّل الخصائص والتكاملات وفق مراحل التطوير المعتمدة.</small>
        </div>
        <ul className="checks light">
          {['واجهة ويب عربية متجاوبة', 'فصل الواجهة عن خدمات الخلفية', 'قابلية التكامل مع تطبيق Android'].map(t => <li key={t}><Check size={18} aria-hidden="true" />{t}</li>)}
        </ul>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" tone="ivory" title="هل لديك سؤال عن تسميع؟" text="إجابات تساعدك على تكوين صورة أوضح عن المنصة وفكرتها والفئات التي تخدمها.">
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
      <p className="faq-mark"><Quote size={18} aria-hidden="true" /> التقنية وسيلة، والعناية بالقرآن هي الغاية.</p>
    </Section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <span className="plate"><img src={LOGO} alt="شعار تسميع" width={200} height={83} /></span>
        <h2 id="contact-title">لرحلة القرآن، نصنع مساحة تليق بها.</h2>
        <p>إدارة منظمة للمؤسسة، ومتابعة أقرب للحلقة، وعناية مستمرة برحلة التعلم.</p>
        <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}`}><Mail size={18} aria-hidden="true" /> تواصل معنا عبر البريد</a>
      </div>
    </section>
  )
}

