import { useState } from 'react'
import {
  ArrowLeft, ArrowUpLeft, BookOpen, Building2, ChartNoAxesCombined, Check,
  ChevronDown, GraduationCap, Menu, Users, UserRound, ShieldCheck, Sparkles,
  BookMarked, CalendarCheck, BarChart3, HeartHandshake, ClipboardCheck,
  Network, Smartphone, LockKeyhole, Layers3, Target, Workflow, Globe2,
  FileBarChart, LibraryBig, MessagesSquare
} from 'lucide-react'

const features = [
  { icon: Building2, title: 'إدارة المؤسسات والفروع', text: 'تنظيم بيانات المؤسسة وفروعها وإعداداتها ضمن مساحة إدارية مترابطة، مع رؤية واضحة لكل مستوى.' },
  { icon: Users, title: 'إدارة الحلقات والكوادر', text: 'إنشاء الحلقات، وربط المعلمين بالطلاب، وتنظيم الجداول والمجموعات التعليمية.' },
  { icon: BookMarked, title: 'الحفظ والمراجعة والتسميع', text: 'توثيق ما أُنجز من الحفظ والمراجعة، وتسجيل جلسات التسميع وملاحظات المتابعة.' },
  { icon: CalendarCheck, title: 'الحضور والالتزام', text: 'متابعة حضور الطلاب وانتظام الحلقات، وتكوين سجل يساعد على ملاحظة الغياب والتكرار.' },
  { icon: FileBarChart, title: 'التقارير والمؤشرات', text: 'عرض ملخصات وتقارير تساعد الإدارة والمعلم على قراءة مستوى التقدم واتخاذ قرارات أفضل.' },
  { icon: ShieldCheck, title: 'المستخدمون والصلاحيات', text: 'تنظيم الوصول بحسب الدور والمسؤولية، مع مراعاة خصوصية بيانات المؤسسة ومستخدميها.' },
]
const modules = [
  { icon: Network, no: '01', title: 'المؤسسات والفروع', text: 'الهيكل الإداري، بيانات المراكز، الفروع والإعدادات.' },
  { icon: Users, no: '02', title: 'المستخدمون والأدوار', text: 'الإدارة، المشرفون، المعلمون، الطلاب وأولياء الأمور.' },
  { icon: LibraryBig, no: '03', title: 'الحلقات والمجموعات', text: 'توزيع الطلاب، ربط المعلمين وتنظيم الجداول.' },
  { icon: BookOpen, no: '04', title: 'الخطط القرآنية', text: 'مقدار الحفظ والمراجعة والأهداف التعليمية.' },
  { icon: ClipboardCheck, no: '05', title: 'التسميع والتقييم', text: 'سجل التسميع، الملاحظات ومستويات الإتقان.' },
  { icon: CalendarCheck, no: '06', title: 'الحضور والمتابعة', text: 'الحضور والغياب وسجل انتظام الطلاب.' },
  { icon: ChartNoAxesCombined, no: '07', title: 'التقارير والتحليلات', text: 'ملخصات الأداء ومؤشرات التقدم.' },
  { icon: MessagesSquare, no: '08', title: 'التواصل والإشعارات', text: 'مساحة مهيأة لدعم التواصل وإيصال المستجدات.' },
]
const audiences = [
  { icon: Building2, title: 'إدارات المؤسسات', text: 'رؤية أشمل للفروع والحلقات والكوادر والأداء.' },
  { icon: GraduationCap, title: 'المشرفون التربويون', text: 'متابعة سير الحلقات ومراجعة مؤشرات الإنجاز.' },
  { icon: UserRound, title: 'المعلمون والمعلمات', text: 'تنظيم الطلاب وتوثيق التسميع والتقدم اليومي.' },
  { icon: HeartHandshake, title: 'الطلاب وأولياء الأمور', text: 'متابعة أوضح للإنجاز والانتظام والخطة التعليمية.' },
]
const steps = [
  ['01', 'تهيئة المؤسسة', 'إعداد بيانات المركز والفروع والهيكل الإداري.'],
  ['02', 'بناء البيئة التعليمية', 'إضافة المستخدمين والحلقات وربط المعلمين بالطلاب.'],
  ['03', 'بدء المتابعة اليومية', 'تسجيل الحضور والحفظ والمراجعة وجلسات التسميع.'],
  ['04', 'قراءة النتائج والتطوير', 'الاستفادة من التقارير لملاحظة التقدم وتحسين المتابعة.'],
]
const faqs = [
  ['ما منصة تسميع؟', 'تسميع منصة رقمية تهدف إلى تنظيم إدارة المؤسسات والمراكز القرآنية، وربط العمل الإداري بالمتابعة التعليمية للحلقات والطلاب.'],
  ['هل تناسب المؤسسات متعددة الفروع؟', 'صُممت المنصة مع مراعاة وجود مؤسسة تضم أكثر من فرع، بحيث يكون التنظيم الإداري قابلاً للتوسع بحسب احتياج المؤسسة.'],
  ['من الفئات التي تستفيد من المنصة؟', 'تخدم المنصة إدارات المؤسسات والمشرفين والمعلمين، كما تستهدف توفير متابعة مناسبة للطلاب وأولياء الأمور.'],
  ['هل يوجد تطبيق للهواتف؟', 'الواجهة التعريفية مصممة لتناسب الشاشات المختلفة. كما أن التوجه التقني يتيح ربط تطبيق Android مستقبلاً بواجهة API موحدة.'],
  ['هل الأرقام الظاهرة في لوحة التحكم حقيقية؟', 'لا. لوحة التحكم المعروضة في الصفحة نموذج بصري توضيحي لشرح شكل التجربة، والأرقام فيها افتراضية وليست بيانات مؤسسة فعلية.'],
]

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={footer ? 'brand footer-brand' : 'brand'} href="#home" aria-label="تسميع - الصفحة الرئيسية">
    <img src={`${import.meta.env.BASE_URL}images/tasmee-logo.svg`} alt="شعار تسميع TASMEE’" />
  </a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['عن المنصة', '#about'], ['المميزات', '#features'], ['المكونات', '#modules'], ['المستفيدون', '#audience'], ['الأسئلة الشائعة', '#faq']]
  return <div className="site-shell" dir="rtl">
    <header className="header"><div className="container nav">
      <Brand />
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة" aria-expanded={menuOpen}><Menu /></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="button button-dark nav-cta" href="#vision">اكتشف رؤيتنا <ArrowLeft size={16}/></a>
    </div></header>
    <main>
      <section className="hero" id="home"><div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> منظومة رقمية لخدمة القرآن وأهله</span>
          <h1>نرتّب تفاصيل الرحلة،<br/><em>ليتفرّغ القلب للقرآن.</em></h1>
          <p className="hero-lead">تسميع منصة رقمية لإدارة المؤسسات والمراكز القرآنية، وتنظيم الفروع والحلقات والمعلمين والطلاب، ومتابعة الحفظ والمراجعة والتسميع في تجربة عربية واضحة ومترابطة.</p>
          <div className="hero-actions"><a className="button button-dark" href="#features">تعرّف على المنصة <ArrowLeft size={17}/></a><a className="button button-light" href="#modules">استكشف المكونات</a></div>
          <div className="hero-note"><span><Check size={14}/> إدارة مترابطة</span><span><Check size={14}/> متابعة تعليمية</span><span><Check size={14}/> تصميم عربي متجاوب</span></div>
        </div>
        <div className="dashboard-wrap"><div className="dashboard">
          <div className="dash-top"><div className="dash-brand"><img src={`${import.meta.env.BASE_URL}images/tasmee-logo.svg`} alt="" /><b>مساحة المؤسسة</b></div><span className="avatar">م</span></div>
          <div className="dash-body"><aside className="dash-side"><b className="active">▦　الرئيسية</b><span>▣　الحلقات</span><span>♙　الطلاب</span><span>♧　المعلمون</span><span>◷　الحضور</span><span>▤　التقارير</span></aside>
            <div className="dash-content"><div className="dash-heading"><div><small>لوحة متابعة توضيحية</small><h3>مرحباً بك في تسميع</h3></div><span className="today">نظرة عامة</span></div>
              <div className="stats"><div><small>الطلاب</small><strong>١٢٨</strong><span>مثال توضيحي</span></div><div><small>الحلقات</small><strong>١٢</strong><span>مثال توضيحي</span></div><div><small>المعلمون</small><strong>١٨</strong><span>مثال توضيحي</span></div></div>
              <div className="progress-card"><div className="progress-title"><b>مؤشرات المتابعة</b><small>بيانات افتراضية للعرض فقط</small></div><div className="progress-row"><span>الحفظ الجديد</span><div><i style={{width:'78%'}}/></div><b>٧٨٪</b></div><div className="progress-row"><span>المراجعة</span><div><i style={{width:'64%'}}/></div><b>٦٤٪</b></div><div className="progress-row"><span>الانتظام</span><div><i style={{width:'91%'}}/></div><b>٩١٪</b></div></div>
            </div></div>
        </div><div className="float-note"><span className="float-icon"><ChartNoAxesCombined size={19}/></span><span><b>صورة أوضح عن التقدم</b><small>الإدارة والمتابعة في مكان واحد</small></span></div></div>
      </div></section>

      <section className="trust-strip"><div className="container trust-inner"><span><Layers3/> من المؤسسة إلى الحلقة</span><i/><span><BookOpen/> من الحفظ إلى المراجعة</span><i/><span><Globe2/> تجربة عربية أولاً</span><i/><span><Smartphone/> شاشات متعددة</span></div></section>

      <section className="section intro" id="about"><div className="container intro-grid"><div><span className="section-tag">فكرة تسميع</span><h2>حين تتعدد المهام،<br/><em>تحتاج الرحلة إلى تنظيم.</em></h2><p>تواجه المؤسسات القرآنية تفاصيل يومية كثيرة؛ من إدارة الفروع وتوزيع الحلقات، إلى متابعة الحضور وتوثيق الحفظ والمراجعة. تجمع تسميع هذه الجوانب في تصور رقمي واحد، لتقليل تشتت المعلومات ومساعدة كل صاحب دور على الوصول إلى ما يخصه.</p><p>الغاية ليست إضافة عبء تقني جديد، بل جعل العمل أكثر وضوحاً، والمتابعة أكثر انتظاماً، والصورة الإدارية والتعليمية أقرب إلى الواقع.</p><a className="text-link" href="#vision">اقرأ رؤيتنا <ArrowLeft size={16}/></a></div><div className="verse-card"><div className="ornament">۞</div><BookOpen size={66} strokeWidth={1.2}/><strong>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</strong><small>الإتقان يبدأ بالمتابعة والعناية</small><span className="verse-ref">سورة المزمل · ٤</span></div></div></section>

      <section className="section features-section" id="features"><div className="container"><div className="section-heading"><span className="section-tag">لماذا تسميع؟</span><h2>من الأعمال المتفرقة،<br/><em>إلى منظومة أكثر ترابطاً.</em></h2><p>مبادئ وتجارب عمل صُممت لتقريب الإدارة من الميدان التعليمي، وتسهيل المتابعة دون تعقيد.</p></div><div className="feature-grid">{features.map(({icon:Icon,title,text})=><article className="feature-card" key={title}><span className="feature-icon"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section modules-section" id="modules"><div className="container"><div className="section-heading"><span className="section-tag">داخل المنصة</span><h2>مكونات تغطي <em>رحلة المؤسسة.</em></h2><p>تقسيم وظيفي يوضح المجالات الأساسية التي تتناولها المنصة، مع قابلية التوسع بحسب احتياجات العمل.</p></div><div className="module-grid">{modules.map(({icon:Icon,no,title,text})=><article className="module-card" key={no}><div className="module-top"><span>{no}</span><Icon size={22}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section audience-section" id="audience"><div className="container"><div className="section-heading"><span className="section-tag">من يستفيد من تسميع؟</span><h2>أدوار مختلفة، <em>وهدف واحد.</em></h2><p>تجربة تراعي اختلاف المسؤوليات، وتربط أطراف العملية التعليمية ضمن إطار منظم.</p></div><div className="audience-grid">{audiences.map(({icon:Icon,title,text})=><article className="audience-card" key={title}><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section how-section" id="how"><div className="container how-grid"><div><span className="section-tag">آلية العمل</span><h2>من التأسيس إلى المتابعة،<br/><em>خطوات واضحة.</em></h2><p>تسير رحلة المؤسسة من إعداد الهيكل الإداري إلى تنظيم البيئة التعليمية، ثم تسجيل النشاط اليومي ومراجعة النتائج. هذا التسلسل يجعل البيانات أكثر ارتباطاً ويمنح الإدارة والمعلم سياقاً أوضح للعمل.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><b>{n}</b><span><strong>{t}</strong><small>{d}</small></span></div>)}</div></div></section>

      <section className="section vision-section" id="vision"><div className="container vision-grid"><div className="vision-symbol"><img src={`${import.meta.env.BASE_URL}images/tasmee-logo.svg`} alt="شعار منصة تسميع"/></div><div><span className="section-tag">رؤيتنا التقنية</span><h2>منصة تنمو مع<br/><em>احتياجات المؤسسات.</em></h2><p>تُبنى تسميع على فصل واضح بين الواجهة وتجربة الاستخدام من جهة، والخدمات والبيانات من جهة أخرى. يعتمد المشروع على Laravel في الخلفية، وReact مع TypeScript في الواجهة، بما يهيئ أساساً للتكامل مع تطبيقات أخرى عبر واجهات API.</p><div className="tech-points"><span><Check/> واجهة ويب عربية متجاوبة</span><span><Check/> بنية خلفية قابلة للتوسع</span><span><Check/> توجه للتكامل مع تطبيق Android</span></div><small className="note-text">التكاملات والخصائص المستقبلية تُفعّل وفق مراحل تطوير المنصة.</small></div></div></section>

      <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="section-tag">إجابات مختصرة</span><h2>أسئلة قد<br/><em>تدور في ذهنك.</em></h2><p>إذا كنت تدير مركزاً قرآنياً أو تشرف على حلقات، فهذه إجابات تساعدك على تكوين صورة أولية عن تسميع.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><details className="faq-item" key={q} open={i===0}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></div></section>

      <section className="contact-band"><div className="container contact-inner"><div><span>تسميع TASMEE’</span><h2>نحو تجربة أكثر عناية برحلة القرآن.</h2><p>تنظيم أفضل للمؤسسة، ومتابعة أقرب للمعلم والطالب.</p></div><a className="button button-gold" href="#home">العودة إلى الأعلى <ArrowUpLeft size={17}/></a></div></section>
    </main>
    <footer><div className="container footer-inner"><Brand footer/><p>تسميع منصة رقمية تهدف إلى تنظيم المؤسسات والمراكز القرآنية، وإدارة الحلقات، ومتابعة الحفظ والمراجعة والتسميع.</p><div className="footer-links"><a href="#about">عن المنصة</a><a href="#features">المميزات</a><a href="#modules">المكونات</a><a href="#faq">الأسئلة الشائعة</a></div><span className="copyright">© {new Date().getFullYear()} تسميع TASMEE’. جميع الحقوق محفوظة.</span></div></footer>
  </div>
}
export default App
