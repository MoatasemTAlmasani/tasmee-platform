import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Sparkles, Users } from 'lucide-react'

/**
 * Intro scene: the sheikh walks into the mosque and takes his place at the mihrab,
 * then the students come in one by one and sit around the Quran stand in a circle.
 * (The circle is drawn as an ellipse to give the room some depth.)
 */

type Ease = [number, number, number, number]
const WALK: Ease = [0.22, 0.61, 0.36, 1]

// Timeline (seconds)
const SHEIKH_START = 0.5
const SHEIKH_TRAVEL = 1.3
const STUDENT_START = 2.0
const STUDENT_GAP = 0.4
const STUDENT_TRAVEL = 0.95

// Circle geometry (viewBox 680 x 520)
const CX = 340
const CY = 345
const RX = 215
const RY = 78
const seatAt = (deg: number) => {
  const r = (deg * Math.PI) / 180
  return { x: CX + RX * Math.sin(r), y: CY - RY * Math.cos(r) }
}
const scaleAt = (y: number) => 0.8 + ((y - 267) / (423 - 267)) * 0.3

// Angles are measured clockwise from the top (where the sheikh sits). The order is the arrival order.
const STUDENTS = [
  { deg: 55, skin: '#A96848', robe: '#557B91', cap: true },
  { deg: 305, skin: '#C1845E', robe: '#B8794F', cap: false },
  { deg: 105, skin: '#C88B63', robe: '#8D6C9C', cap: true },
  { deg: 255, skin: '#A96E4E', robe: '#557B65', cap: true },
  { deg: 150, skin: '#B97852', robe: '#C18D4F', cap: false },
  { deg: 210, skin: '#C1845E', robe: '#6F8F6A', cap: true },
].map((student, order) => ({ ...student, order, ...seatAt(student.deg) }))

/** Time (ms) until the last student is seated. */
export const INTRO_SCENE_MS = Math.round((STUDENT_START + (STUDENTS.length - 1) * STUDENT_GAP + STUDENT_TRAVEL) * 1000)

const BACK = STUDENTS.filter((s) => s.y < 340).sort((a, b) => a.y - b.y)
const FRONT = STUDENTS.filter((s) => s.y >= 340).sort((a, b) => a.y - b.y)

type PersonProps = {
  x: number
  y: number
  scale: number
  /** where the person walks in from (world coordinates, same y as the seat unless stated) */
  startX: number
  startY: number
  delay: number
  travel: number
  still: boolean
  robe: string
  skin: string
  cap?: boolean
  sheikh?: boolean
}

function Person({ x, y, scale, startX, startY, delay, travel, still, robe, skin, cap, sheikh }: PersonProps) {
  const fromX = (startX - x) / scale
  const fromY = (startY - y) / scale
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      <motion.g
        initial={still ? false : { x: fromX, y: fromY, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay, duration: travel, ease: WALK, opacity: { delay, duration: 0.3 } }}
      >
        <motion.g
          animate={still ? undefined : { y: [0, -3, 0, -3, 0] }}
          transition={{ delay, duration: travel * 0.9, ease: 'linear' }}
        >
          <ellipse cx="0" cy="2" rx="32" ry="7" fill="#0B4034" opacity=".14" />
          <path d="M-27 0Q-31 -34 -15 -50Q0 -57 15 -50Q31 -34 27 0Z" fill={robe} />
          {sheikh && <path d="M-25 -33Q0 -58 25 -33L18 -20Q0 -42 -18 -20Z" fill="#F8F3E7" />}
          <circle cx="0" cy="-66" r="15" fill={skin} />
          {sheikh ? (
            <>
              <ellipse cx="0" cy="-80" rx="19" ry="10" fill="#F8F3E7" stroke="#D9C9A3" strokeWidth="1" />
              <path d="M-17 -79Q0 -90 17 -79" fill="none" stroke="#D9C9A3" strokeWidth="1.2" />
              <path d="M-12 -62Q0 -38 12 -62Q0 -52 -12 -62Z" fill="#ECE8DC" stroke="#CFC8B4" strokeWidth="1" />
            </>
          ) : cap ? (
            <path d="M-14 -72Q0 -90 14 -72Z" fill="#F8F3E7" stroke="#D9C9A3" strokeWidth="1" />
          ) : (
            <path d="M-15 -68Q-15 -84 0 -84Q15 -84 15 -68Q0 -76 -15 -68Z" fill="#292F2C" />
          )}
          {!sheikh && <path d="M-6 -60q6 4 12 0" fill="none" stroke="#7A4A36" strokeWidth="2" strokeLinecap="round" />}
        </motion.g>
      </motion.g>
    </g>
  )
}

export default function IntroScene() {
  const still = !!useReducedMotion()
  const student = (s: (typeof STUDENTS)[number]) => (
    <Person
      key={s.deg}
      x={s.x}
      y={s.y}
      scale={scaleAt(s.y)}
      startX={s.deg < 180 ? 780 : -100}
      startY={s.y}
      delay={STUDENT_START + s.order * STUDENT_GAP}
      travel={STUDENT_TRAVEL}
      still={still}
      robe={s.robe}
      skin={s.skin}
      cap={s.cap}
    />
  )

  return (
    <div className="circle-scene" role="img" aria-label="رسم توضيحي لشيخ الحلقة وهو يدخل المسجد ويجلس، ثم يدخل الطلاب ويجلسون حوله في حلقة دائرية">
      <svg viewBox="0 0 680 520" className="circle-art" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="introRoom" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F7F0DF" /><stop offset="1" stopColor="#E4EBDD" /></linearGradient>
          <linearGradient id="introRug" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#B99A62" /><stop offset="1" stopColor="#8C7047" /></linearGradient>
        </defs>
        <rect x="12" y="12" width="656" height="496" rx="34" fill="url(#introRoom)" />

        {/* المحراب والأقواس */}
        <path d="M250 236V140Q250 66 340 58Q430 66 430 140V236Z" fill="#D8E5D8" />
        <path d="M268 236V142Q268 86 340 78Q412 86 412 142V236Z" fill="#F8F5E9" />
        <path d="M300 236V152Q300 116 340 110Q380 116 380 152V236Z" fill="#B8CDBB" />
        <path d="M72 236V150Q72 104 112 100Q152 104 152 150V236Z" fill="#E4EBDD" stroke="#D4C7A9" strokeWidth="3" />
        <path d="M528 236V150Q528 104 568 100Q608 104 608 150V236Z" fill="#E4EBDD" stroke="#D4C7A9" strokeWidth="3" />
        <path d="M12 236H668V474Q668 508 634 508H46Q12 508 12 474Z" fill="#EADFC4" opacity=".6" />
        <path d="M40 236h600" stroke="#D4C7A9" strokeWidth="4" />

        {/* القناديل */}
        <g stroke="#B99A62" strokeWidth="2">
          <path d="M200 28V84M480 28V84" />
        </g>
        <motion.circle cx="200" cy="96" r="20" fill="#F2D98F" initial={{ opacity: 0.15 }} animate={{ opacity: [0.15, 0.34, 0.15] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.circle cx="480" cy="96" r="20" fill="#F2D98F" initial={{ opacity: 0.15 }} animate={{ opacity: [0.15, 0.34, 0.15] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }} />
        <circle cx="200" cy="96" r="9" fill="#E9C766" stroke="#B99A62" strokeWidth="2" />
        <circle cx="480" cy="96" r="9" fill="#E9C766" stroke="#B99A62" strokeWidth="2" />

        {/* السجادة */}
        <motion.g initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <ellipse cx="340" cy="350" rx="250" ry="108" fill="url(#introRug)" opacity=".96" />
          <ellipse cx="340" cy="350" rx="232" ry="94" fill="none" stroke="#E8D6AD" strokeWidth="3" strokeDasharray="5 9" />
        </motion.g>

        {/* وهج لطيف عند اكتمال الحلقة */}
        {!still && (
          <motion.ellipse
            cx="340"
            cy="352"
            rx="130"
            ry="44"
            fill="#F2D98F"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ delay: INTRO_SCENE_MS / 1000 - 0.4, duration: 1.6, ease: 'easeInOut' }}
          />
        )}

        {/* الشيخ يدخل أولاً */}
        <Person x={340} y={267} scale={0.95} startX={780} startY={267} delay={SHEIKH_START} travel={SHEIKH_TRAVEL} still={still} robe="#155B47" skin="#B97852" sheikh />

        {BACK.map(student)}

        {/* المصحف في وسط الحلقة */}
        <motion.g transform="translate(340 318) scale(.8)" initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
          <path d="M-60 18q31-18 60 1 29-19 60-1v53q-31-17-60 2-29-19-60-2z" fill="#F8F3E7" stroke="#8A6D36" strokeWidth="3" />
          <path d="M0 20v53" stroke="#B99A62" strokeWidth="2" />
          <path d="M-47 34q20-8 38 1M-47 45q20-8 38 1M10 35q20-8 38 1M10 46q20-8 38 1" stroke="#9A9A7C" strokeWidth="2" strokeLinecap="round" />
          <path d="M-69 72h138l-13 12h-112z" fill="#B99A62" />
        </motion.g>

        {FRONT.map(student)}
      </svg>
      <div className="scene-caption"><span><BookOpen size={17} /> حلقة حفظ ومراجعة</span><span><Users size={17} /> معلم وطلاب</span></div>
      <div className="scene-stamp"><Sparkles size={16} /> معاً نتعلّم كتاب الله</div>
    </div>
  )
}
