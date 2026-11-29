import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'

export const LOGO = `${import.meta.env.BASE_URL}images/tasmee-logo.jpg`

/** الشعار الرسمي (JPG بخلفية عاجية) — على الخلفيات الداكنة يوضع داخل لوحة عاجية. */
export function Brand({ plate = false }: { plate?: boolean }) {
  return (
    <a className={plate ? 'brand brand-plate' : 'brand'} href="#home" aria-label="تسميع — الرئيسية">
      <img src={LOGO} alt="شعار منصة تسميع TASMEE’" width={200} height={83} />
    </a>
  )
}

export function LinkButton({ href, variant = 'primary', children, arrow = true, onClick }: {
  href: string; variant?: 'primary' | 'gold' | 'ghost'; children: ReactNode; arrow?: boolean; onClick?: () => void
}) {
  return <a className={`btn btn-${variant}`} href={href} onClick={onClick}>{children}{arrow && <ArrowLeft size={18} aria-hidden="true" />}</a>
}

export function Section({ id, tone = 'ivory', title, text, children }: {
  id: string; tone?: 'ivory' | 'mist'; title: string; text?: string; children: ReactNode
}) {
  return (
    <section id={id} className={`section tone-${tone}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {text && <p>{text}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
