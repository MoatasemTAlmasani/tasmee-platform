import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { OrnamentDivider } from './Ornaments'

/** رمز تسميع: محراب يضم مصحفاً مفتوحاً، وفوقه موجة صوتية ترمز إلى التلاوة والتسميع. */
export function Mark({ size = 44 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M14 114V58C14 36 36 22 60 3C84 22 106 36 106 58V114" stroke="var(--logo-main)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 114V60C25 43 42 31 60 15C78 31 95 43 95 60V114" stroke="#B99A62" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 99C50 91 38 89 30 91V71C38 69 50 71 60 79Z" fill="var(--logo-main)" />
      <path d="M60 99C70 91 82 89 90 91V71C82 69 70 71 60 79Z" fill="var(--logo-page)" />
      <path d="M60 79V99" stroke="var(--logo-bg)" strokeWidth="2.5" strokeLinecap="round" />
      <g stroke="#B99A62" strokeWidth="5" strokeLinecap="round">
        <path d="M40 64V54" /><path d="M50 64V44" /><path d="M60 64V32" /><path d="M70 64V44" /><path d="M80 64V54" />
      </g>
    </svg>
  )
}

/** الشعار الكامل: الرمز + «تسميع» بخط الموقع + TASMEE’. onDark للخلفيات الداكنة. */
export function Brand({ onDark = false, href = '#home' }: { onDark?: boolean; href?: string }) {
  return (
    <a className={`brand${onDark ? ' on-dark' : ''}`} href={href} aria-label="تسميع TASMEE’ — الرئيسية">
      <Mark />
      <span className="brand-text"><b>تسميع</b><small>TASMEE’</small></span>
    </a>
  )
}

export function LinkButton({ href, variant = 'primary', children, arrow = true, onClick }: {
  href: string; variant?: 'primary' | 'gold' | 'ghost'; children: ReactNode; arrow?: boolean; onClick?: () => void
}) {
  return <a className={`btn btn-${variant}`} href={href} onClick={onClick}>{children}{arrow && <ArrowLeft size={18} aria-hidden="true" />}</a>
}

export function Section({ id, tone = 'ivory', title, text, children }: {
  id: string; tone?: 'ivory' | 'mist' | 'sand' | 'emerald'; title: string; text?: string; children: ReactNode
}) {
  return (
    <section id={id} className={`section tone-${tone}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <OrnamentDivider />
          <h2 id={`${id}-title`}>{title}</h2>
          {text && <p>{text}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
