import { BookOpen, CalendarDays, CheckCircle2, GraduationCap, Headphones, Users } from 'lucide-react'

type Props = { language: 'ar' | 'en' }

export default function PremiumShowcase({ language }: Props) {
  const en = language === 'en'
  const copy = en ? {
    eyebrow: 'A clearer view of every learning journey',
    title: 'The whole institution, thoughtfully connected.',
    intro: 'A calm, organized workspace for administrators, teachers, students, and parents — with the learning circle always at the heart.',
    admin: 'Institution overview', today: 'Today at a glance', circles: 'Active circles', students: 'Learners', attendance: 'Attendance',
    schedule: 'Today’s circles', morning: 'Morning memorization', afternoon: 'Revision circle', evening: 'Evening recitation',
    roles: 'One platform. Every role.', roleText: 'Purposeful tools that meet each person where they are.',
    cards: [
      ['Administration', 'Branches, teams, permissions, and a clear institutional overview.'],
      ['Teachers', 'Circle plans, attendance, recitation review, and student progress.'],
      ['Students', 'A personal path for memorization, revision, and daily goals.'],
      ['Parents / Guardians', 'A reassuring view of attendance, progress, and teacher updates.'],
    ],
    note: 'Illustrative interface preview — not live student or institution data.'
  } : {
    eyebrow: 'رؤية أوضح لكل رحلة تعليمية',
    title: 'المؤسسة بكل تفاصيلها… في مساحة واحدة.',
    intro: 'مساحة عمل هادئة ومنظمة للإدارة والمعلمين والطلاب وأولياء الأمور؛ وتبقى الحلقة القرآنية دائماً في قلب التجربة.',
    admin: 'نظرة عامة على المؤسسة', today: 'ملخص اليوم', circles: 'الحلقات النشطة', students: 'الطلاب', attendance: 'الحضور',
    schedule: 'حلقات اليوم', morning: 'حلقة الحفظ الصباحي', afternoon: 'حلقة المراجعة', evening: 'مجلس التلاوة المسائي',
    roles: 'منصة واحدة… وتجربة لكل دور.', roleText: 'أدوات واضحة تراعي احتياج كل فرد في رحلته مع القرآن.',
    cards: [
      ['الإدارة', 'الفروع والكوادر والصلاحيات وصورة واضحة عن المؤسسة.'],
      ['المعلم', 'خطط الحلقات والحضور ومراجعة التسميع وتقدم الطلاب.'],
      ['الطالب', 'مسار شخصي للحفظ والمراجعة والأهداف اليومية.'],
      ['ولي الأمر', 'متابعة مطمئنة للحضور والتقدم وتحديثات المعلم.'],
    ],
    note: 'معاينة توضيحية للواجهة — لا تعرض بيانات مؤسسة أو طلاب حقيقيين.'
  }
  return (
    <section className="premium-showcase" aria-labelledby="showcase-title" data-i18n-skip>
      <div className="container">
        <div className="showcase-intro">
          <span className="premium-eyebrow"><span />{copy.eyebrow}</span>
          <h2 id="showcase-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <div className="showcase-layout">
          <div className="showcase-copy">
            <div className="showcase-index">01 <span>—</span> {en ? 'INSTITUTIONAL VIEW' : 'إدارة مترابطة'}</div>
            <h3>{copy.admin}</h3>
            <p>{en ? 'Bring the daily rhythm of your institution into focus, from the first circle to the wider organization.' : 'اجمع تفاصيل العمل اليومي في صورة متكاملة؛ من الحلقة الصغيرة إلى المؤسسة وفروعها.'}</p>
            <ul>
              <li><CheckCircle2 size={18}/>{en ? 'A connected view of circles and teams' : 'صورة مترابطة للحلقات والكوادر'}</li>
              <li><CheckCircle2 size={18}/>{en ? 'Clear follow-up and responsibilities' : 'متابعة واضحة ومسؤوليات محددة'}</li>
              <li><CheckCircle2 size={18}/>{en ? 'A calmer, more focused daily workflow' : 'سير عمل يومي أكثر هدوءاً وتركيزاً'}</li>
            </ul>
            <a href="#experiences" className="showcase-link">{en ? 'Explore role experiences' : 'اكتشف تجارب المستخدمين'} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="dashboard-preview" dir={en ? "ltr" : "rtl"} aria-label={copy.note}>
            <div className="dash-top">
              <div className="dash-brand"><span className="dash-mark"><BookOpen size={17}/></span><b>{en ? 'Tasmee Workspace' : 'مساحة تسميع'}</b></div>
              <span className="dash-live"><i/>{en ? 'Overview' : 'نظرة عامة'}</span>
            </div>
            <div className="dash-heading"><div><small>{copy.today}</small><h3>{copy.admin}</h3></div><span className="dash-date"><CalendarDays size={15}/>{en ? 'Weekly view' : 'عرض أسبوعي'}</span></div>
            <div className="dash-metrics">
              <div className="dash-metric"><span className="metric-icon"><Users size={17}/></span><small>{copy.students}</small><b>١٢٨</b><em>+٨٪</em></div>
              <div className="dash-metric"><span className="metric-icon gold"><BookOpen size={17}/></span><small>{copy.circles}</small><b>١٦</b><em>+٢</em></div>
              <div className="dash-metric"><span className="metric-icon blue"><CheckCircle2 size={17}/></span><small>{copy.attendance}</small><b>٩٤٪</b><em>{en ? 'Stable' : 'مستقر'}</em></div>
            </div>
            <div className="dash-lower">
              <div className="dash-schedule">
                <div className="dash-subhead"><b>{copy.schedule}</b><span>{en ? 'View all' : 'عرض الكل'}</span></div>
                {[copy.morning,copy.afternoon,copy.evening].map((item,i)=><div className="dash-event" key={item}><span className={'event-dot dot-'+i}/><div><b>{item}</b><small>{['٠٨:٠٠ — ٠٩:٠٠','١١:٣٠ — ١٢:٣٠','٠٥:٠٠ — ٠٦:٠٠'][i]}</small></div><span className="event-arrow">↗</span></div>)}
              </div>
              <div className="dash-verse"><span>﴿</span><p className="verse-ar" lang="ar" dir="rtl" data-i18n-skip>وَقُل رَّبِّ زِدْنِي عِلْمًا</p>{en && <small className="verse-tr" lang="en" dir="ltr" data-i18n-skip>And say, “My Lord, increase me in knowledge.”</small>}<small>{en ? 'Taha · 114' : 'طه · ١١٤'}</small><i>۞</i></div>
            </div>
            <div className="dash-foot"><span><i/> {en ? 'A connected learning environment' : 'بيئة تعليمية مترابطة'}</span><small>{en ? 'PREVIEW' : 'نموذج توضيحي'}</small></div>
            <span className="dashboard-glow" aria-hidden="true"/>
          </div>
        </div>
        <div className="roles-showcase">
          <div className="roles-heading"><div><span className="premium-eyebrow"><span/>{en ? 'DESIGNED AROUND PEOPLE' : 'مصممة حول الإنسان'}</span><h3>{copy.roles}</h3></div><p>{copy.roleText}</p></div>
          <div className="role-showcase-grid">
            {copy.cards.map(([title,desc],i)=><article className="role-showcase-card" key={title}><span className="role-card-icon">{[<Users/>,<GraduationCap/>,<BookOpen/>,<Headphones/>][i]}</span><small>0{i+1}</small><h4>{title}</h4><p>{desc}</p><span className="role-card-line"/></article>)}
          </div>
        </div>
        <p className="showcase-disclaimer">{copy.note}</p>
      </div>
    </section>
  )
}
