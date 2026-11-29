# تسميع | TASMEE’

منصة رقمية لإدارة المؤسسات والمراكز والحلقات القرآنية ومتابعة رحلة الحفظ والمراجعة والتسميع.

## المعمارية المعتمدة

المشروع مفصول إلى واجهة أمامية وخادم خلفي:

- **Backend — Laravel 12 / PHP:** قاعدة البيانات، المصادقة، الصلاحيات، إدارة المؤسسات والفروع، منطق الأعمال وواجهات REST API.
- **Frontend — React + TypeScript + Vite:** الموقع الرسمي وتجربة المستخدم ولوحات التحكم.
- **Android:** يتكامل لاحقاً مع نفس Laravel REST API، دون إنشاء منطق أعمال منفصل داخل التطبيق.

## هيكل المشروع

- `app/`, `routes/`, `database/`, `config/`: تطبيق Laravel (Backend).
- `frontend/`: تطبيق React + TypeScript (Frontend).
- `public/`: ملفات Laravel العامة.
- `resources/views/`: واجهات Blade قديمة/انتقالية؛ ليست أساس الواجهة الأمامية المعتمدة.
- `docs/`: نسخة HTML تجريبية ثابتة سابقة، وليست تطبيق الواجهة الحالي.

## تشغيل الواجهة الأمامية

يتطلب Node.js حديثاً وnpm:

```bash
cd frontend
npm install
npm run dev
```

لبناء نسخة الإنتاج:

```bash
npm run build
```

## تشغيل Laravel

يتطلب PHP 8.2+ وComposer 2:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

## ربط React مع Laravel

سيكون الاتصال عبر REST API. يحدد عنوان الخادم في متغير البيئة داخل `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

لا تعتبر واجهات API أو المصادقة أو مزامنة Android مكتملة حتى تنفيذها واختبارها فعلياً.

## الاستضافة

- React يمكن نشره على استضافة واجهات ثابتة مثل Vercel أو GitHub Pages (مع ضبط base path عند الحاجة).
- Laravel يحتاج استضافة تدعم PHP وComposer وقاعدة بيانات؛ GitHub Pages لا يشغّل Laravel.
- لا يوجد رابط إنتاج منشور ومتحقق منه حتى الآن.

## الحالة الحالية

تم إنشاء أساس واجهة React + TypeScript وصفحة تسميع التعريفية المتجاوبة. لم يتم بعد تنفيذ تكامل API، ولا التحقق من بناء المشروع بتشغيل npm build، ولا نشره على استضافة إنتاجية.
