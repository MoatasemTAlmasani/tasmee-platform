import { BookMarked, CalendarCheck, Check, FileBarChart, LayoutDashboard, Users, ShieldCheck } from 'lucide-react'
import { LinkButton } from './ui'

function Mockup() {
  const tiles = [['الطلاب', Users], ['الحلقات', BookMarked], ['الحضور', CalendarCheck]] as const
  return (
    <div className="mock" role="img" aria-label="معاينة توضيحية لواجهة منصة تسميع على الكمبيوتر والهاتف، ببيانات غير حقيقية">
      <div className="arch">
        <div className="desk" aria-hidden="true">
          <div className="desk-bar"><i /><i /><i /><span>مساحة المؤسسة</span></div>
          <div className="desk-body">
            <div className="desk-side"><LayoutDashboard size={16} /><Users size={16} /><BookMarked size={16} /><CalendarCheck size={16} /><FileBarChart size={16} /></div>
            <div className="desk-main">
              <b>لوحة المتابعة</b>
              <div className="tiles">{tiles.map(([t, I]) => <div key={t}><I size={15} /><span>{t}</span><i /></div>)}</div>
              <div className="bars">{[38, 55, 44, 74, 58, 86, 66, 92, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
          </div>
        </div>
        <div className="phone" aria-hidden="true">
          <div className="phone-top"><span>متابعة اليوم</span></div>
          {['الحضور', 'التسميع', 'المراجعة'].map((t, i) => <div className="phone-row" key={t}><span className={i < 2 ? 'ok' : ''}>{i < 2 && <Check size={11} />}</span>{t}</div>)}
          <div className="phone-progress"><i /></div>
        </div>
      </div>
      <p className="mock-note"><ShieldCheck size={14} aria-hidden="true" /> نموذج بصري توضيحي — لا يعرض بيانات حقيقية</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-tag">إدارة قرآنية بروح عصرية</p>
          <h1 id="hero-title">لأن رحلة القرآن تستحق عناية أكبر.</h1>
          <p className="hero-lead">من تنظيم المؤسسة وفروعها، إلى إدارة الحلقات ومتابعة الحفظ والمراجعة والتسميع؛ تجمع تسميع تفاصيل العمل القرآني في تجربة رقمية واحدة، واضحة ومترابطة.</p>
          <div className="hero-actions">
            <LinkButton href="#features" variant="gold">اكتشف إمكانات تسميع</LinkButton>
            <LinkButton href="#about" variant="ghost" arrow={false}>تعرّف على المنصة</LinkButton>
          </div>
        </div>
        <Mockup />
      </div>
      <ul className="container hero-values">
        <li>إدارة أكثر وضوحاً</li><li>متابعة تعليمية منظمة</li><li>تجربة عربية متكاملة</li>
      </ul>
    </section>
  )
}
