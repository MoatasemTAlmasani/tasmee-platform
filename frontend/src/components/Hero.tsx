import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type HTMLMotionProps, type Variants } from 'framer-motion'
import { BookOpen, CheckCircle2, Users, Sparkles } from 'lucide-react'
import { LinkButton } from './ui'

const EASE: [number, number, number, number] = [0.16, 0.78, 0.22, 1]

/** Motion props (initial / animate / style ...) can be passed in; the scene content itself is fixed. */
type SceneProps = Omit<HTMLMotionProps<'div'>, 'children' | 'className' | 'role' | 'aria-label'>

export function QuranCircleScene(props: SceneProps) {
  return (
    <motion.div className="circle-scene" role="img" aria-label="رسم توضيحي لمعلم يجلس مع مجموعة من الطلاب في حلقة قرآنية، والمصاحف أمامهم" {...props}>
      <svg viewBox="0 0 680 520" className="circle-art" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="room" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F7F0DF"/><stop offset="1" stopColor="#E4EBDD"/></linearGradient>
          <linearGradient id="rug" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#B99A62"/><stop offset="1" stopColor="#8C7047"/></linearGradient>
          <linearGradient id="robe" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2A7058"/><stop offset="1" stopColor="#104333"/></linearGradient>
        </defs>
        <rect x="12" y="12" width="656" height="496" rx="34" fill="url(#room)"/>
        <path d="M42 286V126Q42 48 120 48H560Q638 48 638 126V286" fill="#D8E5D8" opacity=".72"/>
        <path d="M70 270V132Q70 76 126 76H554Q610 76 610 132V270" fill="#F8F5E9"/>
        <path d="M288 76h104v194H288z" fill="#B8CDBB"/>
        <path d="M340 76v194M288 172h104" stroke="#F8F5E9" strokeWidth="9"/>
        <path d="M48 290h584" stroke="#D4C7A9" strokeWidth="4"/>
        <path d="M92 286q248-55 496 0v148q-248 72-496 0z" fill="url(#rug)" opacity=".96"/>
        <path d="M111 303q229-44 458 0v116q-229 56-458 0z" fill="none" stroke="#E8D6AD" strokeWidth="3" strokeDasharray="5 9"/>
        <ellipse cx="340" cy="382" rx="178" ry="66" fill="#0B4034" opacity=".13"/>
        {/* المعلم */}
        <g className="intro-teacher">
          <path d="M494 318q-10-80 45-103 55 23 45 103l-10 65h-70z" fill="#D8E4D8"/>
          <path d="M498 306q41-35 82 0l26 77h-132z" fill="#155B47"/>
          <circle cx="539" cy="190" r="34" fill="#B97852"/>
          <path d="M505 187q-2-44 35-47 37 2 39 43-23-17-42-16-15 1-32 20" fill="#263A32"/>
          <path d="M519 229q20 18 41 0" fill="none" stroke="#8E563F" strokeWidth="5" strokeLinecap="round"/>
          <path d="M505 279q-32 9-53 44M573 280q27 8 38 32" fill="none" stroke="#B97852" strokeWidth="16" strokeLinecap="round"/>
        </g>
        {/* طالب في الخلف يسار */}
        <g className="intro-student student-one">
          <path d="M126 343q-8-76 45-93 53 17 49 93l-10 39h-76z" fill="#D5E0D5"/>
          <path d="M127 337q43-32 87 0l24 48H104z" fill="#557B91"/>
          <circle cx="171" cy="222" r="31" fill="#A96848"/>
          <path d="M140 220q-2-38 31-42 34 3 32 42-29-18-63 0" fill="#292F2C"/>
          <path d="M153 257q17 13 34 0" fill="none" stroke="#804B39" strokeWidth="4" strokeLinecap="round"/>
        </g>
        {/* طالب يسار أمامي */}
        <g className="intro-student student-two">
          <path d="M74 401q-3-65 44-82 47 17 45 82l-8 28H84z" fill="#F0E4CC"/>
          <path d="M78 393q39-26 78 0l21 40H57z" fill="#B8794F"/>
          <circle cx="118" cy="301" r="27" fill="#C1845E"/>
          <path d="M91 300q-1-33 28-36 28 2 27 35-26-15-55 1" fill="#303A35"/>
        </g>
        {/* طالب خلف يمين */}
        <g className="intro-student student-three">
          <path d="M399 340q-6-70 44-88 49 18 47 88l-8 42h-77z" fill="#E8D9BF"/>
          <path d="M400 337q41-31 82 0l25 48H377z" fill="#8D6C9C"/>
          <circle cx="443" cy="224" r="30" fill="#C88B63"/>
          <path d="M413 221q0-38 31-39 33 2 31 39-29-16-62 0" fill="#313B36"/>
        </g>
        {/* طالب أمام يمين */}
        <g className="intro-student student-four">
          <path d="M533 411q-4-62 43-78 46 16 43 78l-8 26h-69z" fill="#F2E7D4"/>
          <path d="M533 405q40-25 80 0l20 28H512z" fill="#557B65"/>
          <circle cx="576" cy="319" r="27" fill="#A96E4E"/>
          <path d="M549 317q0-34 28-36 29 2 27 35-27-15-55 1" fill="#303A35"/>
        </g>
        {/* طالب في المقدمة */}
        <g className="intro-student student-five">
          <path d="M248 434q-8-64 42-82 50 18 48 82l-8 26h-75z" fill="#E9E0D1"/>
          <path d="M247 425q43-27 86 0l22 35H225z" fill="#C18D4F"/>
          <circle cx="290" cy="338" r="29" fill="#B97852"/>
          <path d="M261 336q0-37 30-39 31 2 29 38-29-17-59 1" fill="#2B3530"/>
        </g>
        {/* المصحف المفتوح في الوسط */}
        <g transform="translate(318 330)">
          <path d="M-60 18q31-18 60 1 29-19 60-1v53q-31-17-60 2-29-19-60-2z" fill="#F8F3E7" stroke="#8A6D36" strokeWidth="3"/>
          <path d="M0 20v53" stroke="#B99A62" strokeWidth="2"/>
          <path d="M-47 34q20-8 38 1M-47 45q20-8 38 1M10 35q20-8 38 1M10 46q20-8 38 1" stroke="#9A9A7C" strokeWidth="2" strokeLinecap="round"/>
          <path d="M-69 72h138l-13 12h-112z" fill="#B99A62"/>
        </g>
        <g fill="#B99A62"><circle cx="92" cy="104" r="4"/><circle cx="588" cy="104" r="4"/><path d="M92 125l8 8-8 8-8-8zM588 125l8 8-8 8-8-8z"/></g>
      </svg>
      <div className="scene-caption"><span><BookOpen size={17}/> حلقة حفظ ومراجعة</span><span><Users size={17}/> معلم وطلاب</span></div>
      <div className="scene-stamp"><Sparkles size={16}/> معاً نتعلّم كتاب الله</div>
    </motion.div>
  )
}

/* Hero copy: each block fades in and slides up in sequence. */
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

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  // Light parallax: the illustration drifts slower than the page, the ornament drifts further.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 28])
  const decoY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const decoRotate = useTransform(scrollYProgress, [0, 1], [0, 16])

  return (
    <section ref={ref} className="hero" id="home" aria-labelledby="hero-title">
      <motion.div
        className="hero-deco"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
        style={reduceMotion ? undefined : { y: decoY, rotate: decoRotate }}
      >
        <svg viewBox="0 0 200 200" fill="none" stroke="#E6D3A8" strokeWidth="1.4">
          <circle cx="100" cy="100" r="94" strokeDasharray="2 7" />
          <rect x="44" y="44" width="112" height="112" />
          <rect x="44" y="44" width="112" height="112" transform="rotate(45 100 100)" />
          <circle cx="100" cy="100" r="30" />
          <circle cx="100" cy="100" r="5" />
        </svg>
      </motion.div>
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
            <span><CheckCircle2 size={16}/> حلقات منظمة</span>
            <span><CheckCircle2 size={16}/> متابعة لكل طالب</span>
            <span><CheckCircle2 size={16}/> تواصل مع المعلم</span>
          </motion.div>
        </motion.div>
        <QuranCircleScene
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          style={reduceMotion ? undefined : { y: sceneY }}
        />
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
    </section>
  )
}
