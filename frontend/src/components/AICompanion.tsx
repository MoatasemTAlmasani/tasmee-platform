import { BookOpenCheck, BrainCircuit, GraduationCap, LibraryBig, MessagesSquare, ShieldCheck } from 'lucide-react'

type Props = { language: 'ar' | 'en' }

export default function AICompanion({ language }: Props) {
  const en = language === 'en'
  const cards = en ? [
    { icon: GraduationCap, title: 'For students and Qur'an memorizers', text: 'Understand a topic, review memorization, and find carefully selected learning references.' },
    { icon: BookOpenCheck, title: 'For teachers and scholars', text: 'Reach relevant books, scholarly references, and reviewed fatwa sources to support teaching and guidance.' },
    { icon: LibraryBig, title: 'For every visitor', text: 'Explore reliable Islamic knowledge sources through a clear, conversational experience.' },
  ] : [
    { icon: GraduationCap, title: 'للطلاب والحفاظ', text: 'فهم المسائل، ودعم رحلة الحفظ والمراجعة، والوصول إلى مراجع تعليمية منتقاة بعناية.' },
    { icon: BookOpenCheck, title: 'للمعلمين والمشايخ', text: 'الوصول إلى الكتب والمراجع العلمية ومصادر الفتاوى المراجعة بما يدعم التعليم والإرشاد.' },
    { icon: LibraryBig, title: 'لكل من يتصفح التطبيق', text: 'استكشاف مصادر المعرفة الإسلامية الموثوقة من خلال تجربة حوارية سهلة وواضحة.' },
  ]
  return (
    <section className="section ai-companion" id="ai-companion" aria-labelledby="ai-title" data-i18n-skip>
      <div className="container">
        <div className="ai-shell">
          <div className="ai-copy">
            <span className="ai-eyebrow"><BrainCircuit size={17} />{en ? 'A KNOWLEDGE COMPANION — PLANNED FOR THE APP' : 'رفيق معرفي — ضمن تطوير التطبيق'}</span>
            <h2 id="ai-title">{en ? 'A thoughtful AI companion, grounded in trusted sources.' : 'مساعد ذكاء اصطناعي… حوار يستند إلى مصادر موثوقة.'}</h2>
            <p>{en ? 'The app is planned to include a conversational Islamic knowledge assistant that helps students, Qur'an memorizers, teachers, scholars, and visitors discover relevant books, references, and fatwa resources with care.' : 'نخطط لإضافة مساعد معرفي إسلامي داخل التطبيق، يتيح للطلاب والحفاظ والمعلمين والمشايخ والزوار الحوار وطرح الأسئلة، ثم الوصول إلى الكتب والمراجع ومصادر الفتاوى ذات الصلة بعد انتقائها بعناية.'}</p>
            <div className="ai-principle"><ShieldCheck size={21}/><span>{en ? 'Source-first answers: references are selected and reviewed, with clear attribution. The assistant supports learning and research; it does not replace qualified scholars or issue independent fatwas.' : 'الأصل هو توثيق المصدر: مراجع منتقاة ومراجعة مع إظهار بيانات الإحالة بوضوح. المساعد يعين على التعلم والبحث، ولا يحل محل العلماء المؤهلين أو يستقل بإصدار الفتاوى.'}</span></div>
          </div>
          <div className="ai-visual" aria-hidden="true">
            <div className="ai-orbit orbit-one"></div><div className="ai-orbit orbit-two"></div>
            <div className="ai-core"><BrainCircuit size={43}/><span>{en ? 'TASMEE’ AI' : 'مساعد تسميع'}</span></div>
            <div className="ai-source source-book"><BookOpenCheck size={19}/><span>{en ? 'Verified references' : 'مراجع موثوقة'}</span></div>
            <div className="ai-source source-fatwa"><ShieldCheck size={19}/><span>{en ? 'Reviewed sources' : 'مصادر مراجعة'}</span></div>
            <div className="ai-source source-dialog"><MessagesSquare size={19}/><span>{en ? 'Dialogue' : 'حوار معرفي'}</span></div>
          </div>
          <div className="ai-card-grid">
            {cards.map(({icon: Icon,title,text}) => <article className="ai-card" key={title}><span><Icon size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <p className="ai-footnote">{en ? 'A planned capability — not yet available in the current website.' : 'ميزة مخطط لها ضمن التطبيق، وليست خدمة مفعّلة في الموقع الحالي بعد.'}</p>
        </div>
      </div>
    </section>
  )
}
