# تسميع | TASMEE’

الموقع الرسمي لمنصة تسميع لإدارة المؤسسات والحلقات القرآنية، مبني باستخدام Laravel 12 وBlade.

## المتطلبات
- PHP 8.2 أو أحدث
- Composer 2
- امتدادات PHP المطلوبة من Laravel 12

## التشغيل المحلي
```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

افتح `http://127.0.0.1:8000`.

## البنية الحالية
- `routes/web.php`: مسارات الموقع العام.
- `resources/views/home.blade.php`: الصفحة الرئيسية العربية RTL.
- `public/css/site.css`: الهوية البصرية والتصميم المتجاوب.
- `public/images/tasmee-logo.svg`: شعار متجهي قابل للتكبير.

## ملاحظة نطاق
هذه المرحلة تنشئ الموقع التعريفي الرسمي. لوحة إدارة المؤسسات والمصادقة وقاعدة البيانات وواجهات API ستُبنى كمراحل مستقلة بعد اعتماد متطلبات الخادم المشتركة مع تطبيق Android.
