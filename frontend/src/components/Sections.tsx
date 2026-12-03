import { useState } from 'react'
import { ArrowLeft, CalendarCheck, Check, ChevronDown, Quote, Target, Heart } from 'lucide-react'
import { audiences, faqs, features, modules, programs } from '../data/content'
import ContactForm from './ContactForm'
import { Section } from './ui'

export function About() {
  return (
    <Section id="about" tone="ivory" title="رؤية ورسالة تنطلق من خدمة القرآن." text="نؤمن أن التقنية حين تُسخّر لخدمة القرآن وأهله، تصبح وسيلة لتيسير العمل وتعزيز العناية بالتعلّم والمتابعة.">
      <div className="mission-grid">
        <article className="mission-card">
          <span className="mission-icon"><Target size={25} aria-hidden="true" /></span>
          <div><small>رؤيتنا</small><h3>بيئة قرآنية أكثر ترابطاً وتنظيماً.</h3></div>
          <p>أن تكون تسميع مساحة رقمية موثوقة تجمع المؤسسات والحلقات والمعلمين والطلاب في تجربة واضحة، تحفظ للرحلة التعليمية قيمتها وتمنحها أدوات تنظيم عصرية.</p>
        </article>
        <article className="mission-card">
          <span className="mission-icon"><Heart size={25} aria-hidden="true" /></span>
          <div><small>رسالتنا</small><h3>تيسير خدمة القرآن بعناية وإتقان.</h3></div>
          <p>تمكين المؤسسات القرآنية من تنظيم أعمالها ومتابعة طلابها، وتقريب التواصل بين الإدارة والمعلم وولي الأمر، مع جعل التقنية خادمة للهدف لا بديلاً عن دور الإنسان.</p>
        </article>
      </div>
      <div className="mission-verse"><span>﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾</span><small>سورة المزمل · ٤</small></div>
    </Section>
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
          <h2 id="parents-title">المعلم يوجّه، وولي الأمر يتابع، والطالب يتقدم.</h2>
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

function MaleJourneyArt({ variant }: { variant: 'setup' | 'circle' | 'progress' }) {
  const labels = {
    setup: 'رجل يجهّز بيانات مؤسسة قرآنية',
    circle: 'معلم وطلاب ذكور في حلقة قرآنية',
    progress: 'معلم وطلاب ذكور يتابعون التقدم',
  }
  return (
    <svg className={`journey-art journey-art-${variant}`} viewBox="0 0 360 210" role="img" aria-label={labels[variant]} xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="336" height="186" rx="24" fill="#E8F0E8" />
      <circle cx="286" cy="50" r="22" fill="#D6C18F" opacity=".55" />
      <path d="M34 157Q180 112 326 157V184H34Z" fill="#D3C3A2" opacity=".55" />
      {variant === 'setup' && <>
        <rect x="70" y="111" width="220" height="11" rx="5" fill="#9A8055" />
        <path d="M88 122v45m184-45v45" stroke="#9A8055" strokeWidth="8" strokeLinecap="round" />
        <rect x="132" y="75" width="100" height="35" rx="5" fill="#FFFDF5" stroke="#B99A62" strokeWidth="2" />
        <path d="M146 87h70m-70 10h52" stroke="#B5C8B9" strokeWidth="4" strokeLinecap="round" />
        <circle cx="178" cy="48" r="19" fill="#B97852" />
        <path d="M159 48q0-24 19-25 20 1 20 25-18-11-39 0" fill="#293A32" />
        <path d="M145 109q2-38 33-42 33 4 35 42" fill="#155B47" />
        <path d="M155 66q23 10 43 0" stroke="#E8E2D3" strokeWidth="7" strokeLinecap="round" />
      </>}
      {variant === 'circle' && <>
        <ellipse cx="180" cy="155" rx="125" ry="25" fill="#B99A62" opacity=".28" />
        <g>
          <circle cx="180" cy="70" r="19" fill="#B97852" />
          <path d="M161 70q0-24 19-25 20 1 20 25-18-11-39 0" fill="#293A32" />
          <path d="M143 144q0-54 37-57 37 3 37 57" fill="#155B47" />
          <path d="M158 94q22 9 44 0" stroke="#F0E8D8" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g>
          <circle cx="91" cy="119" r="14" fill="#C1845E" />
          <path d="M77 119q0-18 14-19 15 1 15 19-14-8-29 0" fill="#303A35" />
          <path d="M66 169q0-35 25-37 25 2 25 37" fill="#557B91" />
          <circle cx="269" cy="119" r="14" fill="#A96E4E" />
          <path d="M255 119q0-18 14-19 15 1 15 19-14-8-29 0" fill="#303A35" />
          <path d="M244 169q0-35 25-37 25 2 25 37" fill="#8D6C9C" />
        </g>
        <path d="M150 151h60l-6 10h-48z" fill="#F8F3E7" stroke="#9A8055" strokeWidth="2" />
        <path d="M180 151v10" stroke="#9A8055" strokeWidth="2" />
      </>}
      {variant === 'progress' && <>
        <rect x="218" y="48" width="94" height="88" rx="10" fill="#FFFDF5" stroke="#C9D8CB" strokeWidth="2" />
        <path d="M235 111v-18m20 18V78m20 33V66m20 45V88" stroke="#4E876D" strokeWidth="9" strokeLinecap="round" />
        <circle cx="90" cy="75" r="18" fill="#B97852" />
        <path d="M72 75q0-23 18-24 19 1 19 24-17-10-37 0" fill="#293A32" />
        <path d="M57 145q0-51 33-54 34 3 34 54" fill="#155B47" />
        <path d="M70 99q20 8 40 0" stroke="#EDE5D5" strokeWidth="7" strokeLinecap="round" />
        <circle cx="169" cy="128" r="14" fill="#C1845E" />
        <path d="M155 128q0-18 14-19 15 1 15 19-14-8-29 0" fill="#303A35" />
        <path d="M143 177q0-35 26-37 26 2 26 37" fill="#557B91" />
      </>}
    </svg>
  )
}

export function Journey() {
  const journeySteps = [
    { title: 'ابدأ بتجهيز مؤسستك', text: 'عرّف بالمؤسسة وفروعها، وهيّئ الهيكل والأدوار بما يناسب طريقة العمل.', art: 'setup' as const },
    { title: 'نظّم الحلقات والطلاب', text: 'اجمع المعلمين والطلاب في حلقات واضحة، وحدد البرامج والجداول ومسؤوليات المتابعة.', art: 'circle' as const },
    { title: 'تابع التقدم خطوة بخطوة', text: 'تابع الحضور والحفظ والمراجعة والتسميع، واطّلع على صورة أوضح عن سير الرحلة.', art: 'progress' as const },
  ]
  return (
    <Section id="journey" tone="mist" title="كيف تعمل تسميع؟" text="ثلاث خطوات مترابطة تساعد المؤسسة على الانتقال من التنظيم إلى المتابعة، مع بقاء المعلم والطالب في قلب الرحلة.">
      <div className="journey-grid">
        {journeySteps.map((step, index) => (
          <article className="journey-card" key={step.title}>
            <div className="journey-image"><MaleJourneyArt variant={step.art} /><span className="journey-number">{String(index + 1).padStart(2, '0')}</span></div>
            <div className="journey-copy"><h3>{step.title}</h3><p>{step.text}</p></div>
          </article>
        ))}
      </div>
      <p className="journey-note">الرسوم التوضيحية في هذا القسم تعرض شخصيات ذكور فقط، وتمثل مشاهد تعليمية افتراضية.</p>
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
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">لرحلة القرآن، نصنع مساحة تليق بها.</h2>
          <p>إدارة منظمة للمؤسسة، ومتابعة أقرب للحلقة، وعناية مستمرة برحلة التعلم. اترك بيانات مؤسستك وسنتواصل معك.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

