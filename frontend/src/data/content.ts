import {
  Building2, Users, UserRound, UserCog, GraduationCap, School, BookOpen, BookMarked,
  CalendarCheck, ClipboardCheck, ShieldCheck, Network, LibraryBig, MessagesSquare,
  HeartHandshake, FileBarChart, MonitorSmartphone, type LucideIcon,
} from 'lucide-react'

/** بريد التواصل مأخوذ من docs/index.html في المستودع — عدّله هنا إن تغيّر. */
export const CONTACT_EMAIL = 'hello@tasmee.app'

/**
 * روابط التنقل الرئيسي. تُرتّب بنفس ترتيب الأقسام في الصفحة (App.tsx) ليعمل تمييز الرابط النشط بشكل صحيح.
 * قسم «آراء وتجارب» ما زال موجوداً في الصفحة وفي التذييل، وقد أُزيل من القائمة العلوية فقط لتبسيط التنقل.
 */
export const navLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'عن تسميع', href: '#about' },
  { label: 'كيف تعمل المنصة', href: '#journey' },
  { label: 'المميزات', href: '#features' },
  { label: 'تجربة المستخدم', href: '#experiences' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
]

type Item = { icon: LucideIcon; title: string; text: string }

export const features: Item[] = [
  { icon: Building2, title: 'إدارة المؤسسات والفروع', text: 'هيكل إداري واضح يجمع بيانات المؤسسة ومراكزها وفروعها في مساحة منظمة.' },
  { icon: Users, title: 'الحلقات والكوادر التعليمية', text: 'تنظيم الحلقات وربط المعلمين بالطلاب، وإدارة المجموعات والجداول.' },
  { icon: BookMarked, title: 'الحفظ والمراجعة والتسميع', text: 'متابعة رحلة الطالب القرآنية وتوثيق الحفظ والمراجعة وجلسات التسميع.' },
  { icon: CalendarCheck, title: 'الحضور والانضباط', text: 'سجل متابعة للحضور والغياب يساعد على ملاحظة الانتظام مبكراً.' },
  { icon: FileBarChart, title: 'التقارير ومؤشرات الأداء', text: 'قراءة أوضح لمستوى التقدم، ومعلومات تساعد على التخطيط والتحسين.' },
  { icon: ShieldCheck, title: 'الأدوار والصلاحيات', text: 'تنظيم الوصول إلى المعلومات بحسب مسؤولية كل مستخدم ودوره.' },
]

export const modules: Item[] = [
  { icon: Network, title: 'المؤسسات والفروع', text: 'الهيكل الإداري، المراكز، الفروع والإعدادات.' },
  { icon: Users, title: 'المستخدمون والأدوار', text: 'الإدارة، المشرفون، المعلمون، الطلاب وأولياء الأمور.' },
  { icon: LibraryBig, title: 'الحلقات والمجموعات', text: 'توزيع الطلاب، ربط المعلمين وتنظيم الجداول.' },
  { icon: BookOpen, title: 'الخطط القرآنية', text: 'أهداف الحفظ والمراجعة ومقدار الإنجاز.' },
  { icon: ClipboardCheck, title: 'التسميع والتقييم', text: 'سجل التسميع والملاحظات ومستويات الإتقان.' },
  { icon: CalendarCheck, title: 'الحضور والمتابعة', text: 'الانتظام والغياب وسجل الحضور.' },
  { icon: FileBarChart, title: 'التقارير والتحليلات', text: 'ملخصات الأداء ومؤشرات تقدم الحلقات.' },
  { icon: MessagesSquare, title: 'التواصل والإشعارات', text: 'تهيئة قنوات لإيصال المستجدات والتنبيهات.' },
]

export const programs: (Item & { tag: string })[] = [
  { icon: BookOpen, tag: 'التلاوة والتأسيس', title: 'تصحيح القراءة والتلاوة', text: 'العناية بمخارج الحروف، وسلامة النطق، وبناء أساس قرائي متين.' },
  { icon: BookMarked, tag: 'الحفظ والتثبيت', title: 'حفظ القرآن الكريم', text: 'خطة تناسب مستوى الطالب، وتوازن بين الحفظ الجديد ومراجعة المحفوظ.' },
  { icon: ClipboardCheck, tag: 'المراجعة', title: 'المراجعة والتثبيت', text: 'جدولة المراجعة ومتابعتها حتى يثبت المحفوظ.' },
  { icon: GraduationCap, tag: 'التجويد والإتقان', title: 'أحكام التجويد', text: 'تدرج في تعلم الأحكام وتحسين الأداء مع المتابعة والتقييم.' },
  { icon: Users, tag: 'أنماط التعليم', title: 'فردي وجماعي', text: 'تنظيم الحلقات الجماعية أو خطط المتابعة الفردية وفق سياسة المؤسسة.' },
  { icon: MonitorSmartphone, tag: 'التعليم عن بُعد', title: 'حضوري وعن بُعد', text: 'إدارة الجداول والمتابعة للبرامج الحضورية أو الإلكترونية بحسب آلية المؤسسة.' },
]

export const audiences: Item[] = [
  { icon: Building2, title: 'إدارة المؤسسة', text: 'متابعة الفروع والحلقات والكوادر من منظور إداري أشمل.' },
  { icon: School, title: 'مدير الفرع', text: 'تنظيم حلقات الفرع وكوادره ومتابعة سير العمل اليومي.' },
  { icon: UserCog, title: 'المشرف التربوي', text: 'مراجعة سير الحلقات ومؤشرات الإنجاز.' },
  { icon: UserRound, title: 'المعلم والمعلمة', text: 'تنظيم الطلاب وتوثيق التسميع والتقدم اليومي.' },
  { icon: GraduationCap, title: 'الطالب', text: 'متابعة أوضح للخطة والإنجاز والانتظام.' },
  { icon: HeartHandshake, title: 'ولي الأمر', text: 'اطلاع مناسب على انتظام الابن ومستوى تقدمه.' },
]

export const steps = [
  { title: 'أسّس بيئة مؤسستك', text: 'أدخل بيانات المؤسسة والفروع وحدد الهيكل الإداري.' },
  { title: 'أضف المستخدمين وحدد الصلاحيات', text: 'أضف الكوادر والطلاب وحدد دور كل مستخدم وما يصل إليه.' },
  { title: 'أنشئ الحلقات ووزّع الطلاب', text: 'اربط كل طالب بحلقته ومعلمه ونظّم الجداول.' },
  { title: 'نظّم الحفظ والمراجعة والتسميع', text: 'وثّق الحفظ والمراجعة وجلسات التسميع.' },
  { title: 'تابع الحضور والإنجاز', text: 'سجّل الحضور والغياب وراقب انتظام الحلقات والتقدم.' },
  { title: 'استخرج التقارير', text: 'استفد من التقارير لملاحظة التقدم وتطوير الأداء.' },
]

type Faq = { q: string; a: string }

/** الأسئلة الشائعة — نسخة عربية. تعرض الصفحة النسخة المناسبة للغة من خلال faqsEn. */
export const faqs: Faq[] = [
  { q: 'ما منصة تسميع؟', a: 'تسميع منصة رقمية لتعلّم القرآن ومتابعة الحفظ والمراجعة والتسميع؛ يستخدمها الطالب بمفرده أو ضمن حلقة قرآنية، ويستفيد منها المعلمون والمؤسسات والمراكز القرآنية في تنظيم الحلقات ومتابعة الطلاب.' },
  { q: 'هل أستطيع استخدام تسميع بمفردي دون الانضمام إلى حلقة؟', a: 'نعم. المنصة غير مقصورة على المؤسسات؛ يستطيع الطالب أن يتعلّم بمفرده، ويضع خطة حفظ ومراجعة، ويختبر نفسه، ويتابع تقدمه، ويستفيد من أدوات المنصة دون أن ينضم إلى أي حلقة، وله أن ينضم إلى حلقة في أي وقت.' },
  { q: 'هل يمكن تنظيم برامج حفظ وتلاوة وتجويد ومراجعة؟', a: 'نعم، تستهدف المنصة مساعدة المؤسسة على تنظيم برامج متنوعة مثل التلاوة والحفظ والمراجعة والتجويد، بحسب البرامج التي تقدمها المؤسسة فعلياً.' },
  { q: 'هل تناسب المؤسسات متعددة الفروع؟', a: 'صُممت المنصة مع مراعاة وجود مؤسسة تضم أكثر من فرع، بحيث يكون التنظيم الإداري قابلاً للتوسع بحسب احتياج المؤسسة.' },
  { q: 'من الفئات التي تستفيد من المنصة؟', a: 'تخدم المنصة الطالب الذي يتعلّم بمفرده، والمنتسب إلى حلقة، والمعلم وصاحب الحلقة الخاصة، وولي الأمر، وإدارات المؤسسات والمشرفين.' },
  { q: 'هل يمكن استخدام تسميع من الهاتف؟', a: 'الموقع التعريفي والواجهة مصممان للتكيف مع مختلف أحجام الشاشات. كما يتيح التوجه التقني ربط تطبيق أندرويد مستقبلاً بواجهة موحدة لبرمجة التطبيقات.' },
  { q: 'هل الأرقام الظاهرة في النموذج حقيقية؟', a: 'لا. لوحة التحكم المعروضة نموذج بصري توضيحي، ولا تعرض بيانات مؤسسة فعلية.' },
]

/** English FAQ — same order and meaning as `faqs`. */
export const faqsEn: Faq[] = [
  { q: 'What is Tasmee?', a: 'Tasmee is a digital platform for learning the Qur’an and tracking memorization, revision, and recitation. Students can use it on their own or within a Quranic circle, while teachers, institutions, and Quranic centers use it to organize circles and follow their students.' },
  { q: 'Can I use Tasmee on my own, without joining a circle?', a: 'Yes. The platform is not limited to institutions. You can learn on your own, set a memorization and revision plan, test yourself, track your progress, and use the platform’s tools without joining any circle—and you can join a circle at any time.' },
  { q: 'Can it organize memorization, recitation, Tajweed, and revision programs?', a: 'Yes. The platform aims to help institutions organize programs such as recitation, memorization, revision, and Tajweed, depending on the programs they actually offer.' },
  { q: 'Is it suitable for multi-branch institutions?', a: 'The platform is designed with multi-branch institutions in mind, allowing the administrative structure to scale with the institution’s needs.' },
  { q: 'Who can benefit from the platform?', a: 'Tasmee serves independent learners, circle students, teachers and private circle owners, parents, and institution administrators and supervisors.' },
  { q: 'Can Tasmee be used on a phone?', a: 'The informational website and interface are designed to adapt to different screen sizes. The technical direction also allows a future Android app to connect through a unified API.' },
  { q: 'Are the figures shown in the demo real?', a: 'No. The dashboard shown is an illustrative visual mockup and does not display data from a real institution.' },
]
