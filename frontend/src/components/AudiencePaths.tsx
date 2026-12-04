import { Building2, Check, UserRound, Users } from 'lucide-react'
import { OrnamentDivider } from './Ornaments'

type Language = 'ar' | 'en'

const COPY = {
  ar: {
    title: 'ابدأ رحلتك بالطريقة التي تناسبك.',
    text: 'تسميع ليست مقصورة على المؤسسات؛ فالطالب يستطيع أن يتعلّم بمفرده أو ينضم إلى حلقة، والمعلم والمؤسسة يديران حلقاتهم، وكل ذلك في منصة واحدة.',
    note: 'لا يحتاج الطالب إلى مؤسسة أو حلقة ليبدأ، وكل أدوات المنصة تبقى معه إن انضم إلى حلقة لاحقاً.',
    label: 'مسارات الاستخدام',
    cards: [
      {
        tag: 'للمتعلّم الفرد',
        title: 'تعلّم بمفردك',
        text: 'لا تحتاج إلى حلقة لتبدأ؛ ضع خطتك واختبر نفسك وتابع تقدمك بنفسك.',
        items: ['خطة حفظ ومراجعة شخصية', 'اختبارات ذاتية لقياس الحفظ', 'مصحف إلكتروني وتفسير واستماع', 'متابعة التقدم والأخطاء المتكررة'],
      },
      {
        tag: 'للطالب المنتسب',
        title: 'انضم إلى حلقة',
        text: 'انضم بكود أو رابط، وسمّع لمعلمك، وتابع خطتك ونتائجك المعتمدة.',
        items: ['الانضمام بكود أو رابط', 'تسميع مباشر أو تسجيل صوتي', 'خطة وواجبات واضحة', 'نتائج بعد اعتماد المعلم'],
      },
      {
        tag: 'للمعلمين والمؤسسات',
        title: 'أدِر حلقاتك ومؤسستك',
        text: 'نظّم الحلقات والفروع والطلاب، ووثّق التسميع، وتابع الحضور والتقارير بسهولة.',
        items: ['حلقات خاصة برابط أو كود دعوة', 'فروع ومعلمون وصلاحيات', 'تصحيح تفاعلي على المصحف', 'تقارير ومؤشرات أداء'],
      },
    ],
  },
  en: {
    title: 'Begin your journey the way that suits you.',
    text: 'Tasmee is not limited to institutions. Students can learn on their own or join a circle, while teachers and institutions run theirs—all in one platform.',
    note: 'A student doesn’t need an institution or a circle to begin, and every tool stays with them if they join a circle later.',
    label: 'Ways to use Tasmee',
    cards: [
      {
        tag: 'For independent learners',
        title: 'Learn on your own',
        text: 'You don’t need a circle to begin—set your plan, test yourself, and track your own progress.',
        items: ['A personal memorization and revision plan', 'Self-tests to check your memorization', 'Digital Mushaf, tafsir, and audio', 'Progress and recurring-mistake tracking'],
      },
      {
        tag: 'For circle students',
        title: 'Join a circle',
        text: 'Join with a code or link, recite to your teacher, and follow your plan and approved results.',
        items: ['Join with a code or link', 'Live recitation or audio recording', 'Clear plans and assignments', 'Results after teacher approval'],
      },
      {
        tag: 'For teachers and institutions',
        title: 'Run your circles and institution',
        text: 'Organize circles, branches, and students, record recitations, and follow attendance and reports with ease.',
        items: ['Private circles with an invite link or code', 'Branches, teachers, and permissions', 'Interactive correction on the Mushaf', 'Reports and performance indicators'],
      },
    ],
  },
} as const

const ICONS = [UserRound, Users, Building2]

/**
 * Makes it clear, right after the hero, that Tasmee is for the individual learner as much as for circles and
 * institutions. Bilingual through the `language` prop; opted out of the DOM translator (data-i18n-skip)
 * because it owns both languages itself.
 */
export default function AudiencePaths({ language }: { language: Language }) {
  const t = COPY[language]
  return (
    <section id="paths" className="section tone-sand paths-section" aria-labelledby="paths-title" data-i18n-skip>
      <div className="container">
        <header className="section-head">
          <OrnamentDivider />
          <h2 id="paths-title">{t.title}</h2>
          <p>{t.text}</p>
        </header>
        <div className="grid g3 paths-grid" role="list" aria-label={t.label}>
          {t.cards.map((card, i) => {
            const Icon = ICONS[i]
            return (
              <article className="card path-card" role="listitem" key={card.title}>
                <span className="icon"><Icon size={22} aria-hidden="true" /></span>
                <small className="path-tag">{card.tag}</small>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <ul className="path-list">
                  {card.items.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
              </article>
            )
          })}
        </div>
        <p className="paths-note">{t.note}</p>
      </div>
    </section>
  )
}
