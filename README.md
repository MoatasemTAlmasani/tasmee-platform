# تسميع | TASMEE’

الموقع الرسمي التعريفي لمنصة تسميع، وهوية رقمية عربية لإدارة المؤسسات والحلقات القرآنية.

## معاينة الموقع
بعد تفعيل GitHub Pages واكتمال أول عملية نشر عبر Actions:
https://moatasemtalmasani.github.io/tasmee-platform/

## تقنيات المشروع
- Laravel 12 + Blade للموقع والخادم الأساسي.
- HTML/CSS/JavaScript لنسخة الموقع التعريفي الثابتة المنشورة عبر GitHub Pages.
- تصميم عربي RTL متجاوب للهواتف والأجهزة اللوحية والحواسيب.
- شعار SVG قابل للتكبير.

## تشغيل Laravel محلياً
المتطلبات: PHP 8.2+ وComposer 2.
```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```
ثم افتح http://127.0.0.1:8000.

## الاستضافة — توضيح مهم
GitHub Pages يستضيف الملفات الثابتة فقط ولا يشغّل PHP أو Laravel. لذلك مجلد `docs/` هو النسخة التعريفية الثابتة المنشورة على GitHub Pages، بينما تطبيق Laravel الكامل يحتاج استضافة تدعم PHP وComposer وقاعدة بيانات. يمكن ربطهما لاحقاً على نطاق واحد أو نطاقين.

## هيكل أساسي
- `app/` و`routes/`: تطبيق Laravel.
- `resources/views/`: واجهات Blade.
- `public/`: أصول Laravel.
- `docs/`: النسخة الثابتة للموقع التعريفي على GitHub Pages.
- `.github/workflows/pages.yml`: نشر تلقائي عند تحديث `docs/`.

## نطاق النسخة الحالية
الصفحة التعريفية لا تمثل لوحة تشغيل المنصة ولا تحفظ بيانات فعلية. المصادقة ولوحة الإدارة وقاعدة البيانات وواجهات API ومزامنة Android مراحل تطوير لاحقة.
