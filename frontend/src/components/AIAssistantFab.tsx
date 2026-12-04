import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpenCheck, BrainCircuit, GraduationCap, LibraryBig, ShieldCheck, Sparkles, X, type LucideIcon } from 'lucide-react'

type Props = { language: 'ar' | 'en' }

type AssistantItem = { icon: LucideIcon; title: string; text: string }
type AssistantCopy = {
  label: string
  open: string
  close: string
  title: string
  status: string
  greeting: string
  items: AssistantItem[]
  principle: string
  note: string
  cta: string
}

/**
 * Floating "Tasmee AI" launcher (WhatsApp-style round button). Tapping it opens a small panel that
 * explains what the planned assistant will offer. It owns both languages (data-i18n-skip) and
 * says plainly that the assistant is a planned capability of the app, not a live service.
 */
const COPY: Record<'ar' | 'en', AssistantCopy> = {
  ar: {
    label: 'مساعد تسميع الذكي',
    open: 'افتح مساعد تسميع الذكي',
    close: 'إغلاق',
    title: 'مساعد تسميع',
    status: 'رفيق معرفي — ضمن تطوير التطبيق',
    greeting: 'السلام عليكم ورحمة الله. هذا ما يستهدف مساعد تسميع تقديمه لك داخل التطبيق:',
    items: [
      { icon: GraduationCap, title: 'للطلاب والحفاظ', text: 'فهم المسائل، ودعم رحلة الحفظ والمراجعة، والوصول إلى مراجع تعليمية منتقاة بعناية.' },
      { icon: BookOpenCheck, title: 'للمعلمين والمشايخ', text: 'الوصول إلى الكتب والمراجع العلمية ومصادر الفتاوى المراجعة بما يدعم التعليم والإرشاد.' },
      { icon: LibraryBig, title: 'لكل من يتصفح التطبيق', text: 'استكشاف مصادر المعرفة الإسلامية الموثوقة من خلال تجربة حوارية سهلة وواضحة.' },
    ],
    principle: 'الأصل هو توثيق المصدر: مراجع منتقاة ومراجعة مع إظهار بيانات الإحالة بوضوح. المساعد يعين على التعلم والبحث، ولا يحل محل العلماء المؤهلين أو يستقل بإصدار الفتاوى.',
    note: 'ميزة مخطط لها ضمن التطبيق، وليست خدمة مفعّلة في الموقع الحالي بعد.',
    cta: 'اقرأ التفاصيل',
  },
  en: {
    label: 'Tasmee AI Assistant',
    open: 'Open the Tasmee AI assistant',
    close: 'Close',
    title: 'Tasmee’ AI',
    status: 'A knowledge companion — planned for the app',
    greeting: 'Peace be upon you. This is what the Tasmee assistant is planned to offer you inside the app:',
    items: [
      { icon: GraduationCap, title: 'For students and Qur’an memorizers', text: 'Understand a topic, review memorization, and find carefully selected learning references.' },
      { icon: BookOpenCheck, title: 'For teachers and scholars', text: 'Reach relevant books, scholarly references, and reviewed fatwa sources to support teaching and guidance.' },
      { icon: LibraryBig, title: 'For every visitor', text: 'Explore reliable Islamic knowledge sources through a clear, conversational experience.' },
    ],
    principle: 'Source-first answers: references are selected and reviewed, with clear attribution. The assistant supports learning and research; it does not replace qualified scholars or issue independent fatwas.',
    note: 'A planned capability of the app — not yet available on the current website.',
    cta: 'Read the details',
  },
}

export default function AIAssistantFab({ language }: Props) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const fabRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const t = COPY[language]

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      fabRef.current?.focus()
    }
    const onOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (panelRef.current?.contains(target) || fabRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('touchstart', onOutside, { passive: true })
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('touchstart', onOutside)
    }
  }, [open])

  return (
    <div className="ai-fab-root" data-i18n-skip dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="ai-fab-panel"
            className="ai-fab-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="ai-fab-title"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.32, ease: [0.16, 0.78, 0.22, 1] }}
          >
            <div className="ai-fab-head">
              <span className="ai-fab-avatar" aria-hidden="true"><BrainCircuit size={22} /></span>
              <div className="ai-fab-headtext">
                <b id="ai-fab-title">{t.title}</b>
                <small>{t.status}</small>
              </div>
              <button ref={closeRef} type="button" className="ai-fab-close" onClick={() => { setOpen(false); fabRef.current?.focus() }} aria-label={t.close}>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="ai-fab-body">
              <p className="ai-fab-bubble">{t.greeting}</p>
              <ul className="ai-fab-list">
                {t.items.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="ai-fab-item-icon" aria-hidden="true"><Icon size={19} /></span>
                    <div><b>{title}</b><p>{text}</p></div>
                  </li>
                ))}
              </ul>
              <div className="ai-fab-principle"><ShieldCheck size={19} aria-hidden="true" /><span>{t.principle}</span></div>
              <p className="ai-fab-note">{t.note}</p>
              <a className="ai-fab-cta" href="#ai-companion" onClick={() => setOpen(false)}>{t.cta}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        ref={fabRef}
        type="button"
        className={`ai-fab${open ? ' is-open' : ''}`}
        onClick={() => setOpen(current => !current)}
        aria-expanded={open}
        aria-controls="ai-fab-panel"
        aria-label={open ? t.close : t.open}
      >
        <span className="ai-fab-pulse" aria-hidden="true" />
        {open ? <X size={26} aria-hidden="true" /> : <BrainCircuit size={28} aria-hidden="true" />}
        {!open && <Sparkles className="ai-fab-spark" size={14} aria-hidden="true" />}
        {!open && <span className="ai-fab-label" aria-hidden="true">{t.label}</span>}
      </button>
    </div>
  )
}
