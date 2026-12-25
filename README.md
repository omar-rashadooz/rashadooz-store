<div align="center">

<img src="assets/branding/rashadooz-store-logo.webp" width="140" alt="RASHADOOZ STORE">

# RASHADOOZ STORE

**متجر تطبيقاتي: اكتشف، حمّل، استمتع.**

[**🚀 زور المتجر**](https://omar-rashadooz.github.io/rashadooz-store/)

![HTML](https://img.shields.io/badge/HTML5-e51d36?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-17171b?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-29292f?logo=javascript&logoColor=f7df1e)

</div>

<div dir="rtl">

## 📱 التطبيقات

| التطبيق | الوصف | التحميل |
|---|---|---|
| RASHADOOZ BOARD | كيبورد للمطورين، خفيف على الأجهزة الضعيفة | [v0.7](https://github.com/omar-rashadooz/rashadooz-board/releases/download/v0.7/rashadooz-board_v0.7.apk) |
| RASHADOOZ RACE | لعبة سباق فيها تطوير سيارات | [v0.1](https://github.com/omar-rashadooz/Turbo_race.ESP32/releases/download/v0.1/Rashadooz_Race.apk) |
| A.S.M | مغامرة فضائية مستوحاة من رحلات أبولو | [v0.6](https://github.com/omar-rashadooz/A.S.M/releases/download/v0.6/ASM.apk) |
| CodeZ | محرر أكواد خفيف لأندرويد (تجريبي) | [v1.0.0](https://github.com/omar-rashadooz/CodeZ/releases/download/v1.0.0/CodeZ_v1.apk) |

## ✨ المميزات

- تصميم داكن عربي (RTL) متجاوب مع الموبايل
- بحث، وصفحة تفاصيل لكل تطبيق مع لقطات شاشة
- قائمة محفوظات على متصفحك
- من غير Backend ولا مكتبات خارجية

## 🗂️ إضافة تطبيق جديد

اعمل فولدر برقم جديد داخل `apps` (مثلًا `apps/5`) وحط فيه:

</div>

```text
name-5.txt
description-5.txt
logo-5.webp
background-5.webp
1-5.webp … 4-5.webp
```

<div dir="rtl">

وبعدين ضيفه في `apps.json`:

</div>

```json
{ "id": 5, "downloadUrl": "https://.../app.apk", "version": "v1.0", "size": "2 MB" }
```

<div dir="rtl">

## 💻 التشغيل محليًا

</div>

```bash
python3 -m http.server 8000
```

<div align="center">

صُنع بحب بواسطة [Omar (rashadooz)](https://github.com/omar-rashadooz)

</div>
