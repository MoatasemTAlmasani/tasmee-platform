import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { LinkButton } from './ui'
import WelcomeTyper from './WelcomeTyper'
import { ArchEdge, MihrabCrown } from './Ornaments'

const EASE: [number, number, number, number] = [0.16, 0.78, 0.22, 1]

const copyVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
const valuesVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const valueVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

/**
 * Hero copy that owns both languages (the elements carry data-i18n-skip, so the DOM translator leaves them alone).
 * It says plainly that Tasmee is for the individual learner as well as for circles and institutions.
 */
const COPY = {
  ar: {
    tag: 'لكل متعلّم: بمفردك، أو في حلقة، أو عبر مؤسستك',
    lead: 'منصة رقمية يتعلّم فيها الطالب بمفرده أو بانضمامه إلى الحلقات القرآنية، ويتابع حفظه ومراجعته ويختبر نفسه، ويدير فيها المعلم والمؤسسة التسميع بسهولة.',
    points: ['تعلّم بمفردك', 'انضمام إلى الحلقات', 'إدارة للمؤسسات'],
  },
  en: {
    tag: 'For every learner: on your own, in a circle, or through your institution',
    lead: 'A digital platform where students can learn on their own or by joining Quranic circles, follow their memorization and revision, and test themselves—while teachers and institutions manage recitation with ease.',
    points: ['Learn on your own', 'Join Quranic circles', 'Institution management'],
  },
} as const

/**
 * The Mihrab & Light hero: a gold mihrab arch with a soft halo and slow rays of light. Inside the arch the
 * welcome line is typed letter by letter (WelcomeTyper). The Quran-circle scene is still used by the intro.
 * Motion is entrance-only plus a light scroll parallax; the only loops are the slow rays/halo
 * (GPU transform/opacity, disabled for reduced motion in CSS).
 */
export default function EliteHero({ language = 'ar' }: { language?: 'ar' | 'en' }) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 30])
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const t = COPY[language]

  return (
    <section ref={ref} className="hero elite-hero" id="home" aria-labelledby="hero-title">
      <motion.div
        className="elite-hero-lattice"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
      />
      <div className="container hero-grid">
        <motion.div className="hero-copy" variants={copyVariants} initial="hidden" animate="show">
          <motion.p className="hero-tag" variants={itemVariants} data-i18n-skip>{t.tag}</motion.p>
          <motion.h1 id="hero-title" variants={itemVariants}>حلقةٌ يجتمع فيها القلب على القرآن.</motion.h1>
          <motion.p className="hero-lead" variants={itemVariants} data-i18n-skip>{t.lead}</motion.p>
          <motion.div className="hero-actions" variants={itemVariants}>
            <LinkButton href="#features" variant="gold">اكتشف تجربة تسميع</LinkButton>
            <LinkButton href="#about" variant="ghost" arrow={false}>تعرّف على المنصة</LinkButton>
          </motion.div>
          <motion.div className="hero-points" variants={itemVariants} data-i18n-skip>
            {t.points.map(point => <span key={point}><CheckCircle2 size={16} /> {point}</span>)}
          </motion.div>
        </motion.div>
        <motion.div
          className="mihrab-stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          style={reduceMotion ? undefined : { y: stageY }}
        >
          <span className="mihrab-rays" aria-hidden="true" />
          <motion.span className="mihrab-halo" aria-hidden="true" style={reduceMotion ? undefined : { scale: haloScale }} />
          <MihrabCrown />
          <WelcomeTyper />
        </motion.div>
      </div>
      <motion.div
        className="container hero-values"
        variants={valuesVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span variants={valueVariants}>تعلمٌ متدرج</motion.span>
        <motion.span variants={valueVariants}>صحبةٌ على القرآن</motion.span>
        <motion.span variants={valueVariants}>متابعةٌ تربوية</motion.span>
      </motion.div>
      <ArchEdge className="hero-edge" />
    </section>
  )
}
