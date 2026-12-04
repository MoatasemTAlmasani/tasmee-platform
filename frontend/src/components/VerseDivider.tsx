import { motion, type Variants } from 'framer-motion'

type Language = 'ar' | 'en'
type VerseKind = 'verse' | 'hadith'

const EASE: [number, number, number, number] = [0.16, 0.78, 0.22, 1]

/** Short, widely-known texts about learning and reciting the Quran. Arabic text is shown in both languages. */
const TEXTS: Record<VerseKind, { ar: string; arRef: string; en: string; enRef: string }> = {
  verse: {
    ar: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    arRef: 'سورة المزمل · الآية ٤',
    en: 'And recite the Quran with measured recitation.',
    enRef: 'Surah Al-Muzzammil · 73:4',
  },
  hadith: {
    ar: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    arRef: 'رواه البخاري',
    en: 'The best among you are those who learn the Quran and teach it.',
    enRef: 'Narrated by al-Bukhari',
  },
}

const wrapVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
}
const wordVariants: Variants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
}
const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

function Ornament() {
  return (
    <motion.div className="verse-ornament" aria-hidden="true" variants={fadeVariants}>
      <i />
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none" />
      </svg>
      <i />
    </motion.div>
  )
}

/**
 * A calm pause between sections: a verse or hadith about learning the Quran, revealed word by word
 * between two gold ornaments. Entrance-only motion; respects reduced-motion through MotionConfig.
 */
export default function VerseDivider({ language, kind = 'verse' }: { language: Language; kind?: VerseKind }) {
  const t = TEXTS[kind]
  return (
    <section className="verse-divider" data-i18n-skip aria-label={language === 'ar' ? 'آية وتدبّر' : 'A verse for reflection'}>
      <motion.figure
        className="verse-inner"
        variants={wrapVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <Ornament />
        <blockquote className="verse-text" lang="ar" dir="rtl">
          {t.ar.split(' ').map((word, i) => (
            <motion.span key={i} className="verse-word" variants={wordVariants}>{word}</motion.span>
          ))}
        </blockquote>
        {language === 'en' && <motion.p className="verse-translation" variants={fadeVariants}>{t.en}</motion.p>}
        <motion.figcaption className="verse-ref" variants={fadeVariants}>{language === 'ar' ? t.arRef : t.enRef}</motion.figcaption>
        <Ornament />
      </motion.figure>
    </section>
  )
}
