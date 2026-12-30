<p align="center"><b>العربية</b> · <a href="#english">English</a></p>

<h1 align="center">Muse Hub · نسخة عربية</h1>

<p align="center">
  <b>Muse Hub</b> بواجهة عربية كاملة واتجاه كتابة من اليمين إلى اليسار.<br/>
  مساحة عمل متعددة الوكلاء تُستضاف ذاتيًا · محادثة جماعية · لوحة مهام مشتركة · تولّي مباشر للجهاز الافتراضي · حاوية واحدة
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-2EA121?style=flat-square" alt="MIT License" /></a>
</p>

---

## ما هذا المشروع؟

هذه نسخة مشتقة (fork) من مشروع **Muse Hub** الأصلي:

> **المشروع الأصلي:** [Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub) — الإصدار **1.1.18**
> **الترخيص:** MIT — نص الترخيص محفوظ كما هو في ملف [`LICENSE`](./LICENSE) مع حقوق أصحاب المشروع الأصلي.

**التغيير الوحيد** هو تعريب الواجهة ودعم الاتجاه من اليمين إلى اليسار:

1. ترجمة عربية كاملة للواجهة في `frontend/src/i18n/locales/ar/` بنفس آلية اللغتين الصينية والإنجليزية القائمة.
2. إضافة `ar` إلى نوع `Locale` وقائمة اللغات في `frontend/src/i18n/index.ts`، مع `dir="rtl"` و`dirFor()`.
3. قواعد CSS للاتجاه من اليمين إلى اليسار في `frontend/src/style.css`.

لم يُحذف من المشروع الأصلي شيء ولم يُبسَّط شيء: الشيفرة الخلفية والأمامية والاختبارات والنشر والوثائق كلها كما هي.
التغيير في الوثائق محصور في هذه الصفحة وفي إعادة تسمية `README.md` الأصلي (الصيني) إلى [`README_ZH.md`](./README_ZH.md)؛ نسختا [`README_EN.md`](./README_EN.md) و[`README_AR.md`](./README_AR.md) موجودتان أيضًا.

## التشغيل في ثلاث خطوات

```bash
git clone https://github.com/mdwnatrby-star/muse-hub-arabic.git && cd muse-hub-arabic
cp deploy/.env.example deploy/.env     # ضع قيمة عشوائية في JWT_SECRET وكلمة مرور في ADMIN_PASSWORD
docker compose -f deploy/docker-compose.yml up -d --build
```

ثم افتح `http://<عنوان-الخادم>:8910` وسجّل الدخول بـ `ADMIN_USERNAME` و`ADMIN_PASSWORD`.

> **ملاحظة:** استخدم `up -d --build` (بناء من الشيفرة) وليس `pull`. الصورة الجاهزة على GHCR هي نسخة المشروع الأصلي ولا تحتوي التعريب.

## كيف يختلف عن المشروع الأصلي؟

| | المشروع الأصلي `Mengv0320/muse-hub` | هذه النسخة |
| --- | --- | --- |
| الواجهة | الصينية والإنجليزية | **العربية (افتراضي)** والصينية والإنجليزية |
| اتجاه الصفحة | LTR | **RTL** في العربية، LTR في اللغتين الأخريين |
| الشيفرة والخدمات والاختبارات | كما هي | **كما هي، بلا تغيير** |
| الترخيص | MIT | MIT |

## شكر وتقدير

كل الفضل لفريق **Muse Hub** الأصلي: [github.com/Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub).
هذا العمل مجرد تعريب لواجهته، ويخضع لنفس ترخيص MIT.

---

<h2 id="english">English</h2>

<p align="center"><b>Muse Hub — Arabic edition</b><br/>
Full Arabic interface with right-to-left layout.</p>

## What this is

A fork of **Muse Hub** ([Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub), version **1.1.18**, MIT licence — the original
[`LICENSE`](./LICENSE) is kept unchanged with the upstream copyright).

**The only change is Arabisation and RTL.** Specifically:

1. A complete Arabic translation of the interface in `frontend/src/i18n/locales/ar/`, using the same mechanism as the existing Chinese and English locales.
2. `ar` added to the `Locale` type and locale list in `frontend/src/i18n/index.ts`, with `dir="rtl"` and `dirFor()`.
3. RTL rules in `frontend/src/style.css`.

Nothing from upstream was removed or simplified: backend, frontend, tests, deploy files and docs are otherwise identical.
The only documentation change is this front page plus renaming the upstream Chinese `README.md` to [`README_ZH.md`](./README_ZH.md);
upstream [`README_EN.md`](./README_EN.md) and [`README_AR.md`](./README_AR.md) are also included.

## Run it in three commands

```bash
git clone https://github.com/mdwnatrby-star/muse-hub-arabic.git && cd muse-hub-arabic
cp deploy/.env.example deploy/.env     # set JWT_SECRET to a random string and ADMIN_PASSWORD to your password
docker compose -f deploy/docker-compose.yml up -d --build
```

Then open `http://<your-server>:8910` and sign in with `ADMIN_USERNAME` / `ADMIN_PASSWORD`.

> Use `up -d --build` (build from source), not `pull`: the prebuilt GHCR image is upstream's and does not include the Arabic locale.

## How it differs from upstream

| | Upstream `Mengv0320/muse-hub` | This fork |
| --- | --- | --- |
| Interface | Chinese and English | **Arabic (default)**, Chinese, English |
| Layout direction | LTR | **RTL** in Arabic, LTR in the other two |
| Code, services, tests | as-is | **as-is, unchanged** |
| Licence | MIT | MIT |

## Credits

All credit to the upstream **Muse Hub** project: [github.com/Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub).
This repository only adds an Arabic interface to it, under the same MIT licence.
