import { useState } from 'react'
import { ArrowLeft, BookOpen, Building2, ChartNoAxesCombined, Check, ChevronDown, GraduationCap, Menu, Users, UserRound, ShieldCheck, Sparkles, BookMarked, CalendarCheck, BarChart3, HeartHandshake } from 'lucide-react'

const features = [
  { icon: Building2, title: 'إدارة المؤسسات والفروع', text: 'نظّم بيانات مؤسستك وفروعها وإعداداتها من مساحة مركزية واحدة.' },
  { icon: Users, title: 'الحلقات والمعلمون', text: 'إدارة الحلقات والجداول وتوزيع المعلمين والطلاب بسهولة.' },
  { icon: BookMarked, title: 'الحفظ والتسميع', text: 'توثيق الحفظ والمراجعة وجلسات التسميع وملاحظات المعلم.' },
  { icon: CalendarCheck, title: 'الحضور والانضباط', text: 'متابعة حضور الطلاب وانتظام الحلقات وسجل الغياب.' },
  { icon: BarChart3, title: 'التقارير والمؤشرات', text: 'تقارير تساعد الإدارة على فهم الأداء والتقدم التعليمي.' },
  { icon: ShieldCheck, title: 'الصلاحيات والخصوصية', text: 'أدوار واضحة لكل مستخدم مع عزل بيانات المؤسسات.' },
]
const audiences = [
  { icon: Building2, title: 'المؤسسات والمراكز', text: 'إدارة الفروع والحلقات والكوادر ومتابعة الأداء.' },
  { icon: GraduationCap, title: 'المعلمون والمعلمات', text: 'تنظيم الطلاب وتوثيق الحفظ والتقييم اليومي.' },
  { icon: UserRound, title: 'الطلاب والطالبات', text: 'متابعة خطة الحفظ والواجبات والتقدم الشخصي.' },
  { icon: HeartHandshake, title: 'أولياء الأمور', text: 'متابعة انتظام الأبناء ومستوى تقدمهم.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['عن تسميع', '#about'], ['المميزات', '#features'], ['المستفيدون', '#audience'], ['كيف تعمل', '#how']]
  return <div className="site-shell">
    <header className="header"><div className="container nav">
      <a className="brand" href="#home"><span className="brand-mark"><BookOpen size={25}/></span><span>تسميع<small>TASMEE’</small></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة"><Menu/></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="button button-dark nav-cta" href="#contact">تواصل معنا <ArrowLeft size={16}/></a>
    </div></header>
    <main>
      <section className="hero" id="home"><div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> إدارة ذكية لرحلة التعليم القرآني</span>
          <h1>كل آية لها رحلة،<br/><em>وكل رحلة تستحق</em><br/>أن تُتابَع بعناية.</h1>
          <p className="hero-lead">تسميع منصة رقمية تجمع إدارة المؤسسات والمراكز القرآنية مع المعلمين والطلاب وأولياء الأمور، وتسهّل تنظيم الحلقات وتوثيق الحفظ والمراجعة والتسميع في تجربة عربية متكاملة.</p>
          <div className="hero-actions"><a className="button button-dark" href="#features">اكتشف المنصة <ArrowLeft size={17}/></a><a className="button button-light" href="#about">تعرّف علينا</a></div>
          <div className="hero-note"><span><Check size={14}/> إدارة مترابطة</span><span><Check size={14}/> متابعة أوضح</span><span><Check size={14}/> تجربة عربية</span></div>
        </div>
        <div className="dashboard-wrap"><div className="dashboard">
          <div className="dash-top"><div className="dash-brand"><span className="mini-mark">ت</span><b>تسميع</b><small>لوحة المؤسسة</small></div><span className="avatar">م</span></div>
          <div className="dash-body"><aside className="dash-side"><b className="active">▦　الرئيسية</b><span>▣　الحلقات</span><span>♙　الطلاب</span><span>♧　المعلمون</span><span>◷　الحضور</span><span>▤　التقارير</span></aside>
            <div className="dash-content"><div className="dash-heading"><div><small>نظرة عامة</small><h3>مرحباً بك في تسميع</h3></div><span className="today">اليوم</span></div>
              <div className="stats"><div><small>إجمالي الطلاب</small><strong>١٢٨</strong><span>طالب وطالبة</span></div><div><small>الحلقات النشطة</small><strong>١٢</strong><span>حلقة تعليمية</span></div><div><small>المعلمون</small><strong>١٨</strong><span>معلم ومعلمة</span></div></div>
              <div className="progress-card"><div className="progress-title"><b>ملخص التقدم التعليمي</b><small>عرض تجريبي توضيحي</small></div><div className="progress-row"><span>الحفظ الجديد</span><div><i style={{width:'78%'}}/></div><b>٧٨٪</b></div><div className="progress-row"><span>المراجعة</span><div><i style={{width:'64%'}}/></div><b>٦٤٪</b></div><div className="progress-row"><span>الانتظام</span><div><i style={{width:'91%'}}/></div><b>٩١٪</b></div></div>
            </div></div>
        </div><div className="float-note"><span className="float-icon"><ChartNoAxesCombined size={19}/></span><span><b>متابعة أكثر وضوحاً</b><small>كل التفاصيل في مكان واحد</small></span></div></div>
      </div></section>
      <section className="intro section" id="about"><div className="container intro-grid"><div><span className="section-tag">عن منصة تسميع</span><h2>تقنية تخدم التعليم،<br/><em>وتمنح الجهود أثراً أوضح.</em></h2><p>صُممت تسميع لتكون مساحة رقمية مترابطة تساعد المؤسسات القرآنية على إدارة أعمالها اليومية، وتربط الإدارة بالمعلم والطالب وولي الأمر. من تنظيم الحلقات إلى متابعة الحضور والتقدم التعليمي، ضمن تجربة واضحة قابلة للتوسع.</p><a className="text-link" href="#how">اكتشف كيف تعمل المنصة <ArrowLeft size={16}/></a></div><div className="verse-card"><div className="ornament">۞</div><BookOpen size={68} strokeWidth={1.2}/><strong>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</strong><small>تسميع — رفيق الرحلة القرآنية</small></div></div></section>
      <section className="section features-section" id="features"><div className="container"><div className="section-heading"><span className="section-tag">مميزات المنصة</span><h2>كل أدوات المتابعة، <em>في منظومة واحدة.</em></h2><p>مساحة عمل تجمع التنظيم الإداري والعمليات التعليمية، وتمنح كل مستخدم ما يحتاجه.</p></div><div className="feature-grid">{features.map(({icon:Icon,title,text})=><article className="feature-card" key={title}><span className="feature-icon"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section audience-section" id="audience"><div className="container"><div className="section-heading"><span className="section-tag">من يستفيد من تسميع؟</span><h2>رحلة واحدة، <em>وأدوار متكاملة.</em></h2></div><div className="audience-grid">{audiences.map(({icon:Icon,title,text})=><article className="audience-card" key={title}><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section how-section" id="how"><div className="container how-grid"><div><span className="section-tag">كيف تبدأ؟</span><h2>خطوات بسيطة،<br/><em>لعمل أكثر ترابطاً.</em></h2><p>تبدأ المؤسسة بتهيئة بياناتها، ثم تنظيم الفروع والحلقات وإضافة المعلمين والطلاب. بعدها تصبح متابعة الحضور والتسميع والتقدم جزءاً من سير العمل اليومي.</p></div><div className="steps">{[['01','تهيئة المؤسسة','أدخل بيانات المركز والفروع والإعدادات الأساسية.'],['02','تنظيم الحلقات','أضف المعلمين والطلاب وحدد الصلاحيات والجداول.'],['03','متابعة الرحلة','سجّل الحضور والحفظ والمراجعة وجلسات التسميع.'],['04','مراجعة النتائج','استخدم التقارير والمؤشرات لتحسين العملية التعليمية.']].map(([n,t,d])=><div className="step" key={n}><b>{n}</b><span><strong>{t}</strong><small>{d}</small></span></div>)}</div></div></section>
      <section className="contact-band" id="contact"><div className="container contact-inner"><div><span>تسميع TASMEE’</span><h2>لأن كل آية تستحق عناية.</h2><p>نعمل على بناء تجربة رقمية تليق برسالة المؤسسات القرآنية.</p></div><a className="button button-gold" href="mailto:hello@tasmee.app">تواصل معنا <ArrowLeft size={17}/></a></div></section>
    </main>
    <footer><div className="container footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark"><BookOpen size={24}/></span><span>تسميع<small>TASMEE’</small></span></a><p>منصة رقمية لإدارة المؤسسات والحلقات القرآنية ومتابعة رحلة الحفظ والمراجعة والتسميع.</p><span className="copyright">© {new Date().getFullYear()} تسميع. جميع الحقوق محفوظة.</span></div></footer>
  </div>
}
export default App