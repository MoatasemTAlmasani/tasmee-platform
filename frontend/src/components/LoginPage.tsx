import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole, Mail, Moon, ShieldCheck, Sparkles, Sun } from 'lucide-react'
import { Brand } from './ui'

type LoginPageProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  language: 'ar' | 'en'
  onToggleLanguage: () => void
}

export default function LoginPage({ theme, onToggleTheme, language, onToggleLanguage }: LoginPageProps) {
  const ar = language === 'ar'
  const [visible, setVisible] = useState(false)
  const [notice, setNotice] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice(true)
  }

  return (
    <main className="login-page" dir={ar ? 'rtl' : 'ltr'}>
      <div className="login-topbar">
        <Brand href="#home" />
        <div className="login-tools">
          <button type="button" className="login-tool" onClick={onToggleLanguage}>{ar ? 'English' : 'العربية'}</button>
          <button type="button" className="login-tool login-theme" onClick={onToggleTheme} aria-label={ar ? 'تغيير المظهر' : 'Change appearance'}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <a className="login-back" href="#home">{ar ? 'العودة للموقع' : 'Back to website'} {ar ? <ArrowLeft size={17}/> : <ArrowRight size={17}/>}</a>
        </div>
      </div>

      <div className="login-layout">
        <section className="login-story" aria-label={ar ? 'رسالة تسميع' : 'The Tasmee message'}>
          <div className="login-orbit login-orbit-one"/>
          <div className="login-orbit login-orbit-two"/>
          <div className="login-story-content">
            <span className="login-eyebrow"><Sparkles size={16}/> {ar ? 'رحلتك مع القرآن تبدأ من هنا' : 'Your Quran journey starts here'}</span>
            <div className="login-emblem"><BookOpen size={54} strokeWidth={1.25}/><span/></div>
            <h1>{ar ? 'مجلسٌ يجمعنا على كتاب الله' : 'A space united by the Book of Allah'}</h1>
            <p>{ar ? 'مساحة واحدة، وأدوار متكاملة، وعناية بكل خطوة في رحلة الحفظ والمراجعة والتسميع.' : 'One connected space, clear roles, and thoughtful support for every step of memorization, revision, and recitation.'}</p>
            <div className="login-verse">
              <span>﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾</span>
              <small>{ar ? 'سورة طه · ١١٤' : 'Ta-Ha · 114'}</small>
            </div>
          </div>
          <div className="login-story-foot"><ShieldCheck size={17}/> {ar ? 'تجربة صُممت لخدمة المؤسسات القرآنية' : 'Designed for Quranic institutions'}</div>
        </section>

        <section className="login-panel">
          <div className="login-form-wrap">
            <div className="login-mobile-brand"><Brand href="#home"/></div>
            <div className="login-heading">
              <span className="login-heading-icon"><LockKeyhole size={21}/></span>
              <p>{ar ? 'أهلاً بعودتك' : 'Welcome back'}</p>
              <h2>{ar ? 'تسجيل الدخول' : 'Sign in'}</h2>
              <span>{ar ? 'أدخل بيانات حسابك للوصول إلى مساحة العمل' : 'Enter your account details to access your workspace'}</span>
            </div>
            <form id="login-form" className="login-form" onSubmit={submit}>
              <label htmlFor="login-email">{ar ? 'البريد الإلكتروني أو اسم المستخدم' : 'Email or username'}</label>
              <div className="login-input"><Mail size={19}/><input id="login-email" type="text" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} placeholder={ar ? 'أدخل بريدك أو اسم المستخدم' : 'Enter your email or username'}/></div>
              <div className="login-password-label"><label htmlFor="login-password">{ar ? 'كلمة المرور' : 'Password'}</label><a href="#contact">{ar ? 'نسيت كلمة المرور؟' : 'Forgot password?'}</a></div>
              <div className="login-input"><LockKeyhole size={19}/><input id="login-password" type={visible ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder={ar ? 'أدخل كلمة المرور' : 'Enter your password'}/><button type="button" onClick={() => setVisible(v => !v)} aria-label={visible ? (ar ? 'إخفاء كلمة المرور' : 'Hide password') : (ar ? 'إظهار كلمة المرور' : 'Show password')}>{visible ? <EyeOff size={19}/> : <Eye size={19}/>}</button></div>
              <button className="login-submit" type="submit">{ar ? 'الدخول إلى حسابي' : 'Sign in to my account'} {ar ? <ArrowLeft size={18}/> : <ArrowRight size={18}/>}</button>
              {notice && <p className="login-notice" role="status">{ar ? 'هذه واجهة تسجيل الدخول التعريفية حالياً؛ لم يتم ربطها بعد بخدمة حسابات فعلية.' : 'This is currently a presentation login screen; it is not connected to a live account service yet.'}</p>}
            </form>
            <div className="login-security"><ShieldCheck size={17}/><span>{ar ? 'بيانات الدخول لا تُرسل إلى أي خادم في هذه النسخة التعريفية.' : 'Credentials are not sent to any server in this presentation version.'}</span></div>
            <p className="login-help">{ar ? 'ليس لديك حساب؟' : 'Don’t have an account?'} <a href="#contact">{ar ? 'تواصل مع فريق تسميع' : 'Contact the Tasmee team'}</a></p>
          </div>
        </section>
      </div>
      <footer className="login-footer"><span>© {new Date().getFullYear()} TASMEE’</span><span>{ar ? 'التقنية وسيلة، والقرآن هو الغاية.' : 'Technology is the means; the Qur’an is the purpose.'}</span></footer>
    </main>
  )
}
