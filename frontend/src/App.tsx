import { useState } from 'react'
import {
  ArrowLeft, ArrowUpLeft, BookOpen, Building2, ChartNoAxesCombined, Check,
  ChevronDown, GraduationCap, Menu, Users, UserRound, ShieldCheck, Sparkles,
  BookMarked, CalendarCheck, HeartHandshake, ClipboardCheck, Network,
  Smartphone, MonitorSmartphone, Layers3, Globe2, FileBarChart, LibraryBig, MessagesSquare,
  Target, Workflow, Clock3, Star, Quote, CircleCheckBig
} from 'lucide-react'

const features = [
  { icon: Building2, title: 'إدارة المؤسسات والفروع', text: 'هيكل إداري واضح يجمع بيانات المؤسسة ومراكزها وفروعها في مساحة منظمة.' },
  { icon: Users, title: 'الحلقات والكوادر التعليمية', text: 'تنظيم الحلقات وربط المعلمين بالطلاب، وإدارة المجموعات والجداول.' },
  { icon: BookMarked, title: 'الحفظ والمراجعة والتسميع', text: 'متابعة رحلة الطالب القرآنية وتوثيق الحفظ والمراجعة وجلسات التسميع.' },
  { icon: CalendarCheck, title: 'الحضور والانضباط', text: 'سجل متابعة للحضور والغياب يساعد على ملاحظة الانتظام مبكراً.' },
  { icon: FileBarChart, title: 'التقارير ومؤشرات الأداء', text: 'قراءة أوضح لمستوى التقدم، ومعلومات تساعد على التخطيط والتحسين.' },
  { icon: ShieldCheck, title: 'الأدوار والصلاحيات', text: 'تنظيم الوصول إلى المعلومات بحسب مسؤولية كل مستخدم ودوره.' },
]
const modules = [
  { icon: Network, no: '01', title: 'المؤسسات والفروع', text: 'الهيكل الإداري، المراكز، الفروع والإعدادات.' },
  { icon: Users, no: '02', title: 'المستخدمون والأدوار', text: 'الإدارة، المشرفون، المعلمون، الطلاب وأولياء الأمور.' },
  { icon: LibraryBig, no: '03', title: 'الحلقات والمجموعات', text: 'توزيع الطلاب، ربط المعلمين وتنظيم الجداول.' },
  { icon: BookOpen, no: '04', title: 'الخطط القرآنية', text: 'أهداف الحفظ والمراجعة ومقدار الإنجاز.' },
  { icon: ClipboardCheck, no: '05', title: 'التسميع والتقييم', text: 'سجل التسميع والملاحظات ومستويات الإتقان.' },
  { icon: CalendarCheck, no: '06', title: 'الحضور والمتابعة', text: 'الانتظام والغياب وسجل الحضور.' },
  { icon: ChartNoAxesCombined, no: '07', title: 'التقارير والتحليلات', text: 'ملخصات الأداء ومؤشرات تقدم الحلقات.' },
  { icon: MessagesSquare, no: '08', title: 'التواصل والإشعارات', text: 'تهيئة قنوات لإيصال المستجدات والتنبيهات.' },
]
const audiences = [
  { icon: Building2, title: 'إدارات المؤسسات', text: 'متابعة الفروع والحلقات والكوادر من منظور إداري أشمل.' },
  { icon: GraduationCap, title: 'المشرفون التربويون', text: 'مراجعة سير الحلقات ومؤشرات الإنجاز.' },
  { icon: UserRound, title: 'المعلمون والمعلمات', text: 'تنظيم الطلاب وتوثيق التسميع والتقدم اليومي.' },
  { icon: HeartHandshake, title: 'الطلاب وأولياء الأمور', text: 'متابعة أكثر وضوحاً للإنجاز والانتظام والخطة.' },
]
const steps = [
  ['01', 'أسّس بيئة مؤسستك', 'أدخل بيانات المؤسسة والفروع وحدد الهيكل الإداري.'],
  ['02', 'نظّم حلقاتك', 'أضف الكوادر والطلاب واربط كل طالب بحلقته ومعلمه.'],
  ['03', 'تابع الرحلة القرآنية', 'وثّق الحضور والحفظ والمراجعة وجلسات التسميع.'],
  ['04', 'اقرأ الصورة الكاملة', 'استفد من التقارير لملاحظة التقدم وتطوير الأداء.'],
]
const faqs = [
  ['ما منصة تسميع؟', 'تسميع منصة رقمية تهدف إلى تنظيم إدارة المؤسسات والمراكز القرآنية، وربط العمل الإداري بالمتابعة التعليمية للحلقات والطلاب.'],
  ['هل يمكن تنظيم برامج حفظ وتلاوة وتجويد ولغة عربية؟','نعم، تستهدف المنصة مساعدة المؤسسة على تنظيم برامج متنوعة مثل التلاوة والحفظ والمراجعة والتجويد واللغة العربية، بحسب البرامج التي تقدمها المؤسسة فعلياً.'],
  ['هل تناسب المؤسسات متعددة الفروع؟', 'صُممت المنصة مع مراعاة وجود مؤسسة تضم أكثر من فرع، بحيث يكون التنظيم الإداري قابلاً للتوسع بحسب احتياج المؤسسة.'],
  ['من الفئات التي تستفيد من المنصة؟', 'تخدم المنصة إدارات المؤسسات والمشرفين والمعلمين، كما تستهدف توفير متابعة مناسبة للطلاب وأولياء الأمور.'],
  ['هل يمكن استخدام تسميع من الهاتف؟', 'الموقع التعريفي والواجهة مصممان للتكيف مع مختلف أحجام الشاشات. كما يتيح التوجه التقني ربط تطبيق Android مستقبلاً بواجهة API موحدة.'],
  ['هل الأرقام الظاهرة في النموذج حقيقية؟', 'لا. لوحة التحكم المعروضة نموذج بصري توضيحي، والأرقام فيه افتراضية وليست بيانات مؤسسة فعلية.'],
]

const logo = `${import.meta.env.BASE_URL}images/tasmee-logo.jpg`
const inverseLogo = `${import.meta.env.BASE_URL}images/tasmee-logo.svg`

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <a className={inverse ? 'brand brand-inverse' : 'brand'} href="#home" aria-label="تسميع - الرئيسية">
    <img src={inverse ? inverseLogo : logo} alt="شعار منصة تسميع" />
  </a>
}

function DashboardPreview() {
  return <div className="visual-stage" aria-label="معاينة توضيحية لواجهة منصة تسميع">
    <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
    <div className="visual-glow" />
    <div className="floating-label label-top"><span className="label-icon"><BookOpen size={16}/></span><span><b>رحلة قرآنية منظمة</b><small>الحفظ · المراجعة · التسميع</small></span></div>
    <div className="app-window">
      <div className="window-bar"><div className="window-brand"><img src={inverseLogo} alt=""/><span>مساحة المؤسسة</span></div><div className="window-actions"><i/><i/><i/></div></div>
      <div className="window-layout">
        <aside className="window-sidebar"><div className="side-symbol">ت</div><span className="side-active">▦</span><span>▣</span><span>♙</span><span>◷</span><span>▤</span><span>⚙</span></aside>
        <div className="window-main">
          <div className="window-welcome"><div><small>لوحة المتابعة</small><h3>مرحباً بك في تسميع</h3><p>نظرة منظمة على أعمال مؤسستك</p></div><span className="welcome-avatar">م</span></div>
          <div className="window-kpis"><div><span>الطلاب</span><b>١٢٨</b><small><i/> مثال توضيحي</small></div><div><span>الحلقات</span><b>١٢</b><small><i/> مثال توضيحي</small></div><div><span>المعلمون</span><b>١٨</b><small><i/> مثال توضيحي</small></div></div>
          <div className="window-lower"><div className="window-chart"><div className="chart-head"><b>مؤشرات المتابعة</b><small>نموذج توضيحي</small></div><div className="chart-bars">{[36,55,43,76,58,88,67,95,72,84,60,78].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><div className="chart-legend"><span>الحفظ والمراجعة</span><b>عرض توضيحي</b></div></div><div className="window-task"><b>متابعة اليوم</b><div><span className="task-check"><Check size={11}/></span><span>الحضور<small>سجل الحلقة</small></span></div><div><span className="task-check"><Check size={11}/></span><span>التسميع<small>متابعة الطلاب</small></span></div><div><span className="task-dot"/><span>التقارير<small>مؤشرات الأداء</small></span></div></div></div>
        </div>
      </div>
      <div className="window-footnote"><ShieldCheck size={12}/> نموذج بصري ببيانات افتراضية</div>
    </div>
    <div className="floating-label label-bottom"><span className="label-icon gold"><ChartNoAxesCombined size={17}/></span><span><b>رؤية أكثر وضوحاً</b><small>الإدارة والمتابعة في مكان واحد</small></span></div>
    <div className="stage-seal"><img src={inverseLogo} alt=""/></div>
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['عن تسميع', '#about'], ['البرامج', '#programs'], ['المميزات', '#features'], ['المكونات', '#modules'], ['المستفيدون', '#audience'], ['الأسئلة الشائعة', '#faq']]
  return <div className="site-shell" dir="rtl">
    <div className="announcement"><div className="container announcement-inner"><span><Sparkles size={13}/> تسميع — منظومة رقمية لخدمة القرآن وأهله</span><a href="#about">اكتشف الفكرة <ArrowLeft size={13}/></a></div></div>
    <header className="header"><div className="container nav">
      <Brand />
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة" aria-expanded={menuOpen}><Menu /></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="button button-dark nav-cta" href="#vision">رؤية تسميع <ArrowLeft size={15}/></a>
    </div></header>
    <main>
      <section className="hero" id="home"><div className="hero-pattern"/><div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> إدارة قرآنية بروح عصرية</span>
          <h1>لأن رحلة القرآن<br/><em>تستحق عناية أكبر.</em></h1>
          <p className="hero-lead">من تنظيم المؤسسة وفروعها، إلى إدارة الحلقات ومتابعة الحفظ والمراجعة والتسميع؛ تجمع تسميع تفاصيل العمل القرآني في تجربة رقمية واحدة، واضحة ومترابطة.</p>
          <div className="hero-actions"><a className="button button-gold" href="#features">اكتشف إمكانات تسميع <ArrowLeft size={16}/></a><a className="hero-link" href="#about"><span><ArrowUpLeft size={17}/></span> تعرّف على المنصة</a></div>
          <div className="hero-proof"><div className="proof-avatars"><i>ق</i><i>ر</i><i>ن</i></div><span><b>منظومة واحدة</b><small>تجمع الإدارة والمتابعة التعليمية</small></span><div className="proof-divider"/><span className="proof-check"><CircleCheckBig size={18}/></span></div>
        </div>
        <DashboardPreview />
      </div><div className="hero-bottom"><div className="container hero-bottom-inner"><span>إدارة أكثر وضوحاً</span><i/><span>متابعة تعليمية منظمة</span><i/><span>تجربة عربية متكاملة</span></div></div></section>

      <section className="intro-section section" id="about"><div className="container intro-grid"><div className="intro-copy"><span className="section-kicker">01 / فلسفة تسميع</span><h2>نجمع التفاصيل<br/>لنصنع <em>صورة أوضح.</em></h2><p>تدير المؤسسات القرآنية عملاً يومياً مليئاً بالتفاصيل: فروع وحلقات، معلمون وطلاب، حضور وغياب، حفظ ومراجعة وتسميع. وعندما تتوزع هذه التفاصيل بين وسائل متعددة، تصبح المتابعة أصعب وتتشتت الصورة.</p><p>تأتي تسميع لتقريب هذه الجوانب ضمن منظومة رقمية واحدة؛ تساعد الإدارة على التنظيم، والمشرف على المتابعة، والمعلم على توثيق رحلة طلابه، مع إبقاء الهدف الأسمى حاضراً: خدمة القرآن وأهله.</p><a className="inline-link" href="#modules">تعرّف على مكونات المنصة <ArrowLeft size={15}/></a></div><div className="intro-art"><div className="art-frame"><div className="art-corner">۞</div><span className="art-caption">آية وهوية ورسالة</span><BookOpen size={47} strokeWidth={1.15}/><strong>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</strong><small>سورة المزمل · ٤</small><div className="art-bottom-line"/></div><span className="art-side-note">TASMEE’ · DIGITAL QURANIC MANAGEMENT</span></div></div></section>


      <section className="programs-section section" id="programs"><div className="container"><div className="section-head"><div><span className="section-kicker">03 / البرامج والمسارات</span><h2>من التأسيس إلى الإتقان،<br/><em>مسارات تراعي اختلاف المتعلمين.</em></h2></div><p>استلهمنا من تنوع برامج التعليم القرآني والعربي أهمية أن تكون البرامج واضحة، متدرجة، وقابلة للتنظيم بحسب العمر والمستوى والهدف التعليمي.</p></div><div className="program-grid">
        <article className="program-card"><span>01</span><BookOpen size={24}/><small>التلاوة والتأسيس</small><h3>تصحيح القراءة والتلاوة</h3><p>العناية بمخارج الحروف، وسلامة النطق، وبناء أساس قرائي متين.</p></article>
        <article className="program-card"><span>02</span><BookMarked size={24}/><small>الحفظ والتثبيت</small><h3>حفظ القرآن الكريم</h3><p>خطة تناسب مستوى الطالب، وتوازن بين الحفظ الجديد ومراجعة المحفوظ.</p></article>
        <article className="program-card"><span>03</span><GraduationCap size={24}/><small>التجويد والإتقان</small><h3>أحكام التجويد</h3><p>تدرج في تعلم الأحكام وتحسين الأداء مع المتابعة والتقييم.</p></article>
        <article className="program-card"><span>04</span><LibraryBig size={24}/><small>اللغة والمهارات</small><h3>اللغة العربية</h3><p>مسارات تأسيسية للقراءة والكتابة والحروف تناسب احتياج المتعلم.</p></article>
        <article className="program-card"><span>05</span><Users size={24}/><small>أنماط التعليم</small><h3>فردي وجماعي</h3><p>تنظيم الحلقات الجماعية أو خطط المتابعة الفردية وفق سياسة المؤسسة.</p></article>
        <article className="program-card"><span>06</span><MonitorSmartphone size={24}/><small>التعليم عن بُعد</small><h3>تعلم مرن ومتصل</h3><p>إدارة الجداول والمتابعة للبرامج الحضورية أو الإلكترونية بحسب آلية المؤسسة.</p></article>
      </div></div></section>

      <section className="parent-section section"><div className="container parent-grid"><div><span className="section-kicker">04 / شراكة في رحلة الطالب</span><h2>المعلم يوجّه،<br/><em>والأسرة تتابع، والطالب يتقدم.</em></h2><p>نجاح الرحلة التعليمية يحتاج إلى وضوح الأدوار والتواصل المستمر. لذلك تتجه تسميع إلى تنظيم العلاقة بين المؤسسة والمعلم والطالب وولي الأمر، وتقديم صورة متابعة مفهومة عن الانتظام والتقدم.</p><div className="parent-points"><span><Check/> خطة وأهداف تعليمية واضحة</span><span><Check/> متابعة الحضور والتقدم</span><span><Check/> ملاحظات وتقييمات مرتبطة بالطالب</span></div></div><div className="parent-visual"><div className="parent-card"><div className="parent-card-head"><span>ملخص رحلة الطالب</span><span className="parent-status">نموذج توضيحي</span></div><div className="student-row"><span className="student-avatar">ط</span><span><b>ملف الطالب</b><small>الحلقة التعليمية · المستوى الأول</small></span></div><div className="progress-row"><span>الحفظ الجديد</span><b>متابعة دورية</b></div><div className="progress-track"><i style={{width:'72%'}}/></div><div className="progress-row"><span>المراجعة</span><b>خطة مستمرة</b></div><div className="progress-track"><i style={{width:'58%'}}/></div><div className="parent-reminder"><CalendarCheck size={17}/><span><b>موعد المتابعة القادمة</b><small>يُحدد وفق جدول الحلقة</small></span></div></div><small className="parent-disclaimer">تصور واجهة توضيحي، وليس سجلاً لطالب حقيقي.</small></div></div></section>

      <section className="features-section section" id="features"><div className="container"><div className="section-head"><div><span className="section-kicker">02 / قيمة المنصة</span><h2>كل ما تحتاجه المؤسسة،<br/><em>في مساحة واحدة.</em></h2></div><p>أدوات مترابطة صُممت لتقليل تشتت العمل اليومي، وتسهيل الوصول إلى المعلومات، ودعم المتابعة من الإدارة إلى الحلقة.</p></div><div className="feature-grid">{features.map(({icon:Icon,title,text},i)=><article className="feature-card" key={title}><div className="feature-top"><span className="feature-number">0{i+1}</span><span className="feature-icon"><Icon size={21}/></span></div><h3>{title}</h3><p>{text}</p><span className="feature-arrow"><ArrowUpLeft size={16}/></span></article>)}</div></div></section>

      <section className="modules-section section" id="modules"><div className="container"><div className="section-head modules-head"><div><span className="section-kicker">03 / بنية العمل</span><h2>منظومة متكاملة<br/><em>تغطي رحلة المؤسسة.</em></h2></div><p>مجالات وظيفية مترابطة تشكل أساس إدارة العمل القرآني، مع قابلية التوسع بحسب احتياجات المؤسسة ومراحل التطوير.</p></div><div className="module-grid">{modules.map(({icon:Icon,no,title,text})=><article className="module-card" key={no}><div className="module-top"><span>{no}</span><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div><div className="modules-foot"><span><Layers3 size={17}/> من الهيكل الإداري إلى تفاصيل الحلقة</span><span>بنية قابلة للتوسع <ArrowLeft size={14}/></span></div></div></section>

      <section className="audience-section section" id="audience"><div className="container"><div className="section-head"><div><span className="section-kicker">04 / لمن صُممت؟</span><h2>تختلف الأدوار،<br/><em>وتتكامل الجهود.</em></h2></div><p>تراعي تسميع تعدد المسؤوليات داخل المؤسسة القرآنية، وتستهدف أن يحصل كل طرف على تجربة تناسب طبيعة عمله.</p></div><div className="audience-grid">{audiences.map(({icon:Icon,title,text},i)=><article className="audience-card" key={title}><span className="audience-index">0{i+1}</span><Icon size={26}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="journey-section section" id="journey"><div className="container journey-grid"><div className="journey-intro"><span className="section-kicker">05 / كيف تعمل؟</span><h2>خطوات بسيطة،<br/><em>وأثر ممتد.</em></h2><p>تبدأ رحلة المؤسسة من التهيئة والتنظيم، ثم تنتقل إلى المتابعة اليومية وقراءة النتائج. تسلسل واضح يجعل العمل أكثر ترابطاً.</p><div className="journey-stamp"><Target size={19}/><span>تنظيم يخدم الهدف<small>والهدف هو إتقان رحلة القرآن</small></span></div></div><div className="journey-steps">{steps.map(([n,t,d])=><div className="journey-step" key={n}><b>{n}</b><div><h3>{t}</h3><p>{d}</p></div><Check size={16}/></div>)}</div></div></section>

      <section className="vision-section section" id="vision"><div className="container vision-panel"><div className="vision-brand"><img src={inverseLogo} alt="شعار تسميع"/><span>رؤية تقنية تنمو مع احتياجات المؤسسات</span></div><div className="vision-copy"><span className="section-kicker">06 / الأساس التقني</span><h2>تجربة اليوم،<br/><em>وقابلية الغد.</em></h2><p>يعتمد المشروع على Laravel في الخلفية، وReact مع TypeScript في الواجهة، بما يهيئ أساساً منظماً للخدمات والبيانات والتكامل عبر واجهات API، مع توجه لربط تطبيق Android مستقبلاً.</p><div className="tech-list"><span><Check/> واجهة ويب عربية متجاوبة</span><span><Check/> فصل الواجهة عن خدمات الخلفية</span><span><Check/> قابلية التكامل مع تطبيق Android</span></div><small>تُفعّل الخصائص والتكاملات وفق مراحل التطوير المعتمدة.</small></div></div></section>

      <section className="faq-section section" id="faq"><div className="container faq-grid"><div className="faq-intro"><span className="section-kicker">07 / الأسئلة الشائعة</span><h2>هل لديك<br/><em>سؤال عن تسميع؟</em></h2><p>إجابات تساعدك على تكوين صورة أوضح عن المنصة وفكرتها والفئات التي تخدمها.</p><div className="faq-mark"><Quote size={22}/><span>التقنية وسيلة،<br/>والعناية بالقرآن هي الغاية.</span></div></div><div className="faq-list">{faqs.map(([q,a],i)=><details className="faq-item" key={q} open={i===0}><summary><span>{q}</span><ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></div></section>

      <section className="closing-section"><div className="closing-pattern"/><div className="container closing-inner"><img src={logo} alt="تسميع"/><span className="section-kicker">TASMEE’ · تسميع</span><h2>لرحلة القرآن،<br/><em>نصنع مساحة تليق بها.</em></h2><p>إدارة منظمة للمؤسسة، ومتابعة أقرب للحلقة، وعناية مستمرة برحلة التعلم.</p><a className="button button-gold" href="#home">ابدأ من هنا <ArrowUpLeft size={16}/></a></div></section>
    </main>
    <footer><div className="container footer-main"><div className="footer-about"><Brand inverse/><p>تسميع منصة رقمية تهدف إلى تنظيم المؤسسات والمراكز القرآنية، وإدارة الحلقات، ومتابعة الحفظ والمراجعة والتسميع.</p></div><div className="footer-nav"><b>استكشف تسميع</b><a href="#about">عن المنصة</a><a href="#programs">البرامج والمسارات</a><a href="#features">المميزات</a><a href="#modules">المكونات</a><a href="#faq">الأسئلة الشائعة</a></div><div className="footer-nav"><b>مجالات المنصة</b><a href="#audience">المستفيدون</a><a href="#journey">آلية العمل</a><a href="#vision">الرؤية التقنية</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} تسميع TASMEE’. جميع الحقوق محفوظة.</span><a href="#home">العودة للأعلى ↑</a></div></footer>
  </div>
}
export default App
