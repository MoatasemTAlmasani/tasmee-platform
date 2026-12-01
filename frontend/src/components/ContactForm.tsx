import { useState, type FormEvent } from 'react'
import { Copy, Mail } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/content'

type Status = 'idle' | 'opened' | 'copied' | 'copy-failed'

/** الموقع ثابت (GitHub Pages) ولا يوجد خادم بعد، لذا يجهّز النموذج رسالة بريد جاهزة في تطبيق البريد لدى الزائر. */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [body, setBody] = useState('')

  const build = (f: HTMLFormElement) => {
    const d = new FormData(f)
    const v = (k: string) => String(d.get(k) ?? '').trim()
    const branchValue = v('branches')
    const branches = document.documentElement.lang === 'en'
      ? ({ one: 'One branch', 'two-five': '2 to 5 branches', 'more-five': 'More than 5 branches' } as Record<string, string>)[branchValue] || 'Not specified'
      : ({ one: 'فرع واحد', 'two-five': 'من 2 إلى 5 فروع', 'more-five': 'أكثر من 5 فروع' } as Record<string, string>)[branchValue] || 'غير محدد'
    return {
      subject: `${document.documentElement.lang === 'en' ? 'Tasmee inquiry' : 'طلب تواصل بخصوص تسميع'} — ${v('org')}`,
      text: document.documentElement.lang === 'en' ? `Name: ${v('name')}\nInstitution or center: ${v('org')}\nBranches: ${branches}\nContact: ${v('contact')}\n\nMessage:\n${v('message') || '—'}` : `الاسم: ${v('name')}\nالمؤسسة أو المركز: ${v('org')}\nعدد الفروع: ${branches}\nوسيلة التواصل: ${v('contact')}\n\nالرسالة:\n${v('message') || '—'}`,
    }
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { subject, text } = build(e.currentTarget)
    setBody(`${subject}\n\n${text}`)
    setStatus('opened')
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(`${document.documentElement.lang === 'en' ? 'To' : 'إلى'}: ${CONTACT_EMAIL}\n${body}`); setStatus('copied') }
    catch { setStatus('copy-failed') }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field"><label htmlFor="f-name">الاسم</label><input id="f-name" name="name" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="f-org">اسم المؤسسة أو المركز</label><input id="f-org" name="org" required /></div>
      <div className="row">
        <div className="field"><label htmlFor="f-contact">جوال أو بريد للتواصل</label><input id="f-contact" name="contact" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="f-br">عدد الفروع <span>(اختياري)</span></label>
          <select id="f-br" name="branches" defaultValue=""><option value="">اختر</option><option value="one">فرع واحد</option><option value="two-five">من 2 إلى 5 فروع</option><option value="more-five">أكثر من 5 فروع</option></select></div>
      </div>
      <div className="field"><label htmlFor="f-msg">رسالتك <span>(اختياري)</span></label><textarea id="f-msg" name="message" rows={4} /></div>
      <label className="consent"><input type="checkbox" required /> <span>أوافق على استخدام بياناتي للرد على طلبي، وقرأت <a href="#privacy">سياسة الخصوصية</a>.</span></label>
      <button className="btn btn-gold" type="submit"><Mail size={18} aria-hidden="true" /> تجهيز الرسالة</button>
      <div className="form-status" role="status" aria-live="polite">
        {status !== 'idle' && <>
          <p>جهّزنا رسالتك في تطبيق البريد، راجعها ثم أرسلها. إن لم يفتح التطبيق، انسخ النص وأرسله إلى {CONTACT_EMAIL}.</p>
          <button type="button" className="btn btn-ghost" onClick={copy}><Copy size={16} aria-hidden="true" /> نسخ نص الرسالة</button>
          {status === 'copied' && <p>تم النسخ.</p>}{status === 'copy-failed' && <p>تعذر النسخ تلقائياً، انسخ النص يدوياً.</p>}
        </>}
      </div>
    </form>
  )
}
