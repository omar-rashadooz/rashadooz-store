# RASHADOOZ STORE

متجر تطبيقات عربي (RTL) يعمل على GitHub Pages باستخدام HTML وCSS وJavaScript فقط، دون قاعدة بيانات أو Backend.

## المميزات

- هوية RASHADOOZ STORE مع الشعار المرفق.
- تصميم داكن بالأحمر والأسود والأبيض والرمادي، وخط Cairo محلي.
- صفحة رئيسية وصفحة تفاصيل مستقلة لكل تطبيق.
- بحث، ومعرض لأربع صور، وزر تنزيل، وقائمة «للتحميل لاحقًا».
- قائمة المحفوظات تعمل عبر LocalStorage على متصفح الزائر.

## بنية الملفات

```text
.
├── index.html
├── styles.css
├── app.js
├── apps.json
├── site-config.js
├── favicon.svg
├── assets/
│   ├── fonts/
│   │   ├── Cairo-Bold.ttf
│   │   └── Cairo-Black.ttf
│   └── branding/
│       └── rashadooz-store-logo.webp
└── apps/
    └── 1/
        ├── name-1.txt
        ├── description-1.txt
        ├── logo-1.png
        ├── background-1.png
        ├── 1-1.png
        ├── 2-1.png
        ├── 3-1.png
        └── 4-1.png
```

## إضافة تطبيق جديد

أنشئ مجلدًا برقم ID جديد داخل `apps`، مثل `apps/2/`، وضع الملفات التالية مع استبدال `2` برقم التطبيق: 

```text
name-2.txt
description-2.txt
logo-2.png
background-2.png
1-2.png
2-2.png
3-2.png
4-2.png
```

- اكتب اسم التطبيق داخل `name-ID.txt`.
- اكتب الوصف المختصر داخل `description-ID.txt`.
- صورة الشعار `logo-ID.png`، والخلفية `background-ID.png`.
- صور التطبيق الأربع `1-ID.png` حتى `4-ID.png`.

بعدها سجّل التطبيق في مصفوفة `apps` داخل `apps.json`:

```json
{
  "apps": [
    { "id": 1, "downloadUrl": "https://github.com/USER/REPO/releases/download/v1/app.apk", "version": "1.0.0", "size": "25 MB" },
    { "id": 2, "downloadUrl": "https://github.com/USER/REPO/releases/download/v1/app2.apk", "version": "1.0.0", "size": "18 MB" }
  ]
}
```

ضع رابط الملف الفعلي في `downloadUrl`، وليس رابط صفحة المستودع فقط. اتركه فارغًا مؤقتًا إذا لم يتوفر رابط التنزيل بعد.

**مهم:** يجب إضافة كل تطبيق إلى `apps.json`؛ GitHub Pages لا يسرد مجلدات المستودع تلقائيًا.

## تخصيص رابط GitHub

افتح `site-config.js` وضع رابط حسابك:

```js
window.STORE_CONFIG = {
  storeName: "RASHADOOZ STORE",
  githubUrl: "https://github.com/your-username"
};
```

## النشر على GitHub Pages

1. ارفع محتويات هذا المجلد إلى المستودع.
2. افتح Settings ثم Pages.
3. اختر Deploy from a branch.
4. اختر `main` ومجلد `/(root)` ثم Save.

## التشغيل محليًا

من داخل مجلد المشروع شغّل:

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000`. لا تفتح `index.html` مباشرة لأن الموقع يحتاج خادم HTTP لقراءة JSON وملفات النص.


## Sitemap

The sitemap is available at `sitemap.xml` and lists the store homepage. Application details currently use JavaScript hash routes (for example, `#app/1`); URL fragments are not separate crawlable URLs in a standard XML sitemap.
