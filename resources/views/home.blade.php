<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#0b5745">
    <meta name="description" content="تسميع منصة عربية متكاملة لإدارة المؤسسات والحلقات القرآنية، ومتابعة الحفظ والمراجعة والتسميع من مكان واحد.">
    <title>تسميع | منصة إدارة المؤسسات والحلقات القرآنية</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('images/tasmee-logo.svg') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/site.css') }}">
</head>
<body>
<header class="site-header">
    <div class="container nav-wrap">
        <a class="brand" href="{{ route('home') }}" aria-label="تسميع - الرئيسية">
            <img src="{{ asset('images/tasmee-logo.svg') }}" alt="شعار تسميع">
        </a>
        <button class="menu-toggle" aria-label="فتح القائمة" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
        <nav class="main-nav" id="main-nav">
            <a class="active" href="#home">الرئيسية</a>
            <a href="#about">عن المنصة</a>
            <a href="#features">المميزات</a>
            <a href="#audience">لمن تسميع؟</a>
            <a href="#how">كيف تعمل؟</a>
            <a href="#contact">تواصل معنا</a>
        </nav>
        <div class="nav-actions">
            <a class="btn btn-ghost btn-small" href="#contact">تواصل معنا</a>
            <a class="btn btn-primary btn-small" href="#start">ابدأ رحلتك <span aria-hidden="true">←</span></a>
        </div>
    </div>
</header>

<main>
<section class="hero" id="home">
    <div class="hero-pattern"></div>
    <div class="container hero-grid">
        <div class="hero-copy">
            <span class="eyebrow"><span class="eyebrow-dot"></span> تعليم قرآني بإدارة أكثر سهولة</span>
            <h1>كل ما تحتاجه لإدارة<br><span>حلقاتك القرآنية</span><br>في منصة واحدة</h1>
            <p class="hero-lead">تسميع تجمع إدارة المؤسسات والفروع والحلقات، ومتابعة الطلاب والمعلمين، وتوثيق الحفظ والمراجعة والتسميع في تجربة عربية واضحة ومترابطة.</p>
            <div class="hero-actions">
                <a class="btn btn-primary btn-large" href="#start">اكتشف تسميع <span aria-hidden="true">←</span></a>
                <a class="btn btn-outline btn-large" href="#features"><span class="play-icon">▶</span> تعرّف على المميزات</a>
            </div>
            <div class="hero-trust"><div class="avatar-stack"><i>ق</i><i>ت</i><i>م</i></div><span>منظومة واحدة تخدم الإدارة والتعليم والأسرة</span></div>
        </div>
        <div class="hero-visual" aria-label="تصور توضيحي للوحة منصة تسميع">
            <div class="visual-glow"></div>
            <div class="dashboard-window">
                <div class="dash-top"><div class="dash-brand"><span class="mini-mark">ت</span><b>تسميع</b></div><div class="dash-user"><span class="user-dot"></span><span>مرحباً بك</span><span class="dash-bell">♧</span></div></div>
                <div class="dash-body">
                    <aside class="dash-side"><span class="side-active">▦　الرئيسية</span><span>▣　الحلقات</span><span>♙　الطلاب</span><span>♧　المعلمون</span><span>◷　الحضور</span><span>▤　التقارير</span></aside>
                    <div class="dash-content"><div class="dash-heading"><div><small>لوحة المتابعة</small><h3>نظرة عامة على مؤسستك</h3></div><span class="date-chip">هذا الأسبوع</span></div>
                        <div class="metric-grid"><div class="metric"><small>الطلاب</small><b>١٢٨</b><em>↗ متابعة مستمرة</em></div><div class="metric"><small>الحلقات</small><b>١٢</b><em>نشطة</em></div><div class="metric"><small>المعلمون</small><b>١٨</b><em>مسندون</em></div></div>
                        <div class="dash-lower"><div class="chart-card"><b>تقدم الحفظ والمراجعة</b><div class="bars"><i style="height:42%"></i><i style="height:65%"></i><i style="height:52%"></i><i style="height:82%"></i><i style="height:60%"></i><i style="height:94%"></i><i style="height:72%"></i></div><div class="chart-labels"><span>سبت</span><span>أحد</span><span>اثن</span><span>ثلا</span><span>أرب</span><span>خمي</span><span>جمع</span></div></div><div class="activity-card"><b>آخر الأنشطة</b><p><i class="activity-icon">✓</i><span>تم تسجيل حضور الحلقة<small>منذ ١٥ دقيقة</small></span></p><p><i class="activity-icon gold">✦</i><span>جلسة تسميع جديدة<small>منذ ساعة</small></span></p><p><i class="activity-icon">↗</i><span>تحديث خطة مراجعة<small>منذ ساعتين</small></span></p></div></div>
                    </div>
                </div>
            </div>
            <div class="floating-note note-one"><span class="note-icon">✓</span><span><b>متابعة دقيقة</b><small>لكل طالب وحلقة</small></span></div>
            <div class="floating-note note-two"><span class="note-icon gold-bg">◷</span><span><b>حضور منظم</b><small>وسجل واضح</small></span></div>
            <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
        </div>
    </div>
    <div class="container hero-benefits">
        <div><span class="benefit-icon">⌂</span><span><b>إدارة المؤسسات والفروع</b><small>تنظيم مركزي ومرن</small></span></div>
        <div><span class="benefit-icon">▤</span><span><b>إدارة الحلقات والطلاب</b><small>بيانات مترابطة وواضحة</small></span></div>
        <div><span class="benefit-icon">✧</span><span><b>الحفظ والمراجعة والتسميع</b><small>رحلة تعليمية موثقة</small></span></div>
        <div><span class="benefit-icon">⌁</span><span><b>تقارير ومتابعة</b><small>قرارات مبنية على البيانات</small></span></div>
    </div>
</section>

<section class="section about-section" id="about">
    <div class="container about-grid">
        <div class="section-copy"><span class="section-kicker">عن منصة تسميع</span><h2>نحو تعليم قرآني<br><span>أكثر تنظيماً وأثراً</span></h2><p>تسميع منصة رقمية صُممت لتسهيل إدارة المؤسسات والمراكز القرآنية، وربط الإدارة بالمعلمين والطلاب وأولياء الأمور. نوفر مساحة واحدة لتنظيم الحلقات، ومتابعة الحضور، وتوثيق الحفظ والمراجعة والتسميع، مع رؤية أوضح لتقدم كل طالب.</p><a class="text-link" href="#how">اكتشف كيف تعمل المنصة <span>←</span></a></div>
        <div class="about-art"><div class="art-ring"></div><div class="book-art"><span>۞</span><b>وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</b><small>منظومة تجمع العلم والإدارة</small></div><div class="art-stat"><b>منظومة مترابطة</b><small>من المؤسسة إلى الحلقة والطالب</small></div></div>
    </div>
</section>

<section class="section features-section" id="features">
    <div class="container">
        <div class="section-heading centered"><span class="section-kicker">مميزات تسميع</span><h2>إدارة متكاملة، <span>وتعليم أكثر وضوحاً</span></h2><p>أدوات عملية تساعد مؤسستك على تنظيم العمل اليومي ومتابعة الأثر التعليمي.</p></div>
        <div class="feature-grid">
            <article class="feature-card"><span class="feature-icon">⌂</span><h3>إدارة المؤسسات والفروع</h3><p>إدارة بيانات المؤسسة وفروعها وإعداداتها من مساحة مركزية واحدة.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
            <article class="feature-card"><span class="feature-icon">♧</span><h3>الحلقات والمعلمون</h3><p>تنظيم الحلقات والجداول وتوزيع المعلمين والطلاب وفق الهيكل المعتمد.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
            <article class="feature-card"><span class="feature-icon">۞</span><h3>الحفظ والمراجعة والتسميع</h3><p>توثيق جلسات التسميع ومتابعة الحفظ والمراجعة وتسجيل الملاحظات والأخطاء.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
            <article class="feature-card"><span class="feature-icon">◷</span><h3>الحضور والجداول</h3><p>تسجيل الحضور والغياب ومتابعة انتظام الحلقات ومواعيدها.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
            <article class="feature-card"><span class="feature-icon">▥</span><h3>التقارير والمؤشرات</h3><p>تقارير تساعد الإدارة والمعلم على فهم مستوى الالتزام والتقدم التعليمي.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
            <article class="feature-card"><span class="feature-icon">⌁</span><h3>تجربة مرنة ومتعددة الأجهزة</h3><p>موقع ويب متجاوب مع توجه لتكامل تطبيق Android والعمل دون اتصال.</p><a href="#start">اكتشف المزيد <span>←</span></a></article>
        </div>
    </div>
</section>

<section class="section audience-section" id="audience">
    <div class="container">
        <div class="section-heading"><span class="section-kicker">من يستفيد من تسميع؟</span><h2>مصممة لتخدم <span>كل أطراف الرحلة القرآنية</span></h2></div>
        <div class="audience-grid">
            <article class="audience-card"><span>▦</span><h3>المؤسسات والمراكز</h3><p>إدارة الفروع والحلقات والكوادر ومتابعة الأداء العام.</p></article>
            <article class="audience-card"><span>✧</span><h3>المعلمون والمعلمات</h3><p>تنظيم الطلاب والجلسات وتوثيق الحفظ والمراجعة والتقييم.</p></article>
            <article class="audience-card"><span>♙</span><h3>الطلاب والطالبات</h3><p>متابعة مسار الحفظ والواجبات والتقدم في رحلتهم التعليمية.</p></article>
            <article class="audience-card"><span>♡</span><h3>أولياء الأمور</h3><p>متابعة انتظام الأبناء ومستوى التقدم من خلال صلاحيات مخصصة.</p></article>
        </div>
    </div>
</section>

<section class="section how-section" id="how">
    <div class="container how-grid">
        <div class="section-copy"><span class="section-kicker">كيف تبدأ؟</span><h2>خطوات واضحة<br><span>لبداية منظمة</span></h2><p>تبدأ المؤسسة بتهيئة بياناتها، ثم تنظيم الفروع والحلقات وإضافة المعلمين والطلاب. بعد ذلك تصبح متابعة الحضور والتسميع والتقدم جزءاً من سير العمل اليومي.</p><a class="btn btn-primary" href="#start">ابدأ مع تسميع <span>←</span></a></div>
        <div class="steps"><div class="step"><b>01</b><span><strong>أنشئ ملف المؤسسة</strong><small>أدخل بيانات المركز والفروع والإعدادات الأساسية.</small></span></div><div class="step"><b>02</b><span><strong>نظّم الحلقات والمستخدمين</strong><small>أضف المعلمين والطلاب وحدد الصلاحيات والجداول.</small></span></div><div class="step"><b>03</b><span><strong>تابع الرحلة التعليمية</strong><small>سجّل الحضور والحفظ والمراجعة وجلسات التسميع.</small></span></div><div class="step"><b>04</b><span><strong>راجع التقارير والتقدم</strong><small>استخدم المؤشرات لمتابعة الأداء وتحسين العملية التعليمية.</small></span></div></div>
    </div>
</section>

<section class="cta-section" id="start"><div class="container cta-inner"><div><span class="section-kicker light">ابدأ رحلتك مع تسميع</span><h2>لأن كل آية تستحق عناية</h2><p>اجعل إدارة مؤسستك القرآنية أكثر ترابطاً، وامنح فريقك أدوات تساعده على التركيز على التعليم.</p></div><a class="btn btn-light btn-large" href="#contact">تواصل معنا <span>←</span></a></div></section>

<section class="section contact-section" id="contact"><div class="container contact-inner"><div><span class="section-kicker">تواصل معنا</span><h2>يسعدنا أن نكون<br><span>جزءاً من رحلتكم</span></h2><p>للاستفسارات أو لطلب معلومات عن المنصة، اتركوا لنا رسالة وسنعمل على التواصل معكم.</p></div><div class="contact-placeholder"><span class="contact-symbol">✉</span><b>قنوات التواصل قريباً</b><small>سيتم تفعيل نموذج التواصل وبيانات الدعم ضمن إعدادات الإطلاق.</small></div></div></section>
</main>

<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><img src="{{ asset('images/tasmee-logo.svg') }}" alt="تسميع"><p>منصة عربية لإدارة المؤسسات والحلقات القرآنية، ومتابعة رحلة التعليم والحفظ والمراجعة.</p></div><div><b>روابط سريعة</b><a href="#about">عن المنصة</a><a href="#features">المميزات</a><a href="#audience">المستفيدون</a><a href="#how">كيف تعمل؟</a></div><div><b>المنصة</b><a href="#start">ابدأ رحلتك</a><a href="#contact">تواصل معنا</a><a href="#home">العودة للأعلى ↑</a></div></div><div class="container footer-bottom"><span>© {{ date('Y') }} تسميع TASMEE’. جميع الحقوق محفوظة.</span><span>صُممت لخدمة القرآن وأهله</span></div></footer>
<script>
document.querySelector('.menu-toggle')?.addEventListener('click', function () {
    const nav = document.querySelector('.main-nav');
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.main-nav')?.classList.remove('is-open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
}));
</script>
</body>
</html>