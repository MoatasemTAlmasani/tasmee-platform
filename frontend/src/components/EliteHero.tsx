import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { LinkButton } from './ui'
import { QuranCircleScene } from './Hero'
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
 * The Mihrab & Light hero: the existing Quran-circle scene (QuranCircleScene, shared with the intro and
 * left unchanged) is set inside a gold mihrab arch with a soft halo and slow rays of light.
 * Copy and CTAs are identical to the previous hero. Motion is entrance-only plus a light scroll parallax;
 * the only loops are the slow rays/halo (GPU transform/opacity, disabled for reduced motion in CSS).
 */
export default function EliteHero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 30])
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])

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
          <motion.p className="hero-tag" variants={itemVariants}>بيئة قرآنية تجمع الطلاب والمعلمين</motion.p>
          <motion.h1 id="hero-title" variants={itemVariants}>حلقةٌ يجتمع فيها القلب على القرآن.</motion.h1>
          <motion.p className="hero-lead" variants={itemVariants}>مشهد يومي للتعلّم والتلاوة والتسميع؛ حيث يلتقي الطلاب بمعلمهم، ويتابع كل طالب حفظه ومراجعته في بيئة قرآنية منظمة عبر منصة تسميع.</motion.p>
          <motion.div className="hero-actions" variants={itemVariants}>
            <LinkButton href="#features" variant="gold">اكتشف تجربة تسميع</LinkButton>
            <LinkButton href="#about" variant="ghost" arrow={false}>تعرّف على المنصة</LinkButton>
          </motion.div>
          <motion.div className="hero-points" variants={itemVariants}>
            <span><CheckCircle2 size={16} /> حلقات منظمة</span>
            <span><CheckCircle2 size={16} /> متابعة لكل طالب</span>
            <span><CheckCircle2 size={16} /> تواصل مع المعلم</span>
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
          <QuranCircleScene
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
          />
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
