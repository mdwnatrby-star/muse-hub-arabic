<p align="center"><b>العربية</b> · <a href="#english">English</a> · <a href="./README_EN.md">README_EN</a> · <a href="./README_ZH.md">中文</a></p>

<h1 align="center">Muse Hub · نسخة عربية</h1>

<p align="center">
  <b>Muse Hub</b> بواجهة عربية كاملة واتجاه كتابة من اليمين إلى اليسار.<br/>
  مساحة عمل متعددة الوكلاء تُستضاف ذاتيًا · محادثة جماعية · لوحة مهام مشتركة · تولّي مباشر للجهاز الافتراضي · حاوية واحدة
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-2EA121?style=flat-square" alt="MIT License" /></a>
</p>

![واجهة Muse Hub بالعربية](docs/screenshots/workspace-ar.png)

---

## ما هذا المشروع؟

نسخة مشتقة (fork) من **Muse Hub** الأصلي، معرَّبة بالكامل:

> **المشروع الأصلي:** [Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub)
> **الأساس:** الفرع `main` عند الالتزام `1576575` — وهو 12 التزامًا بعد الوسم `v1.1.18`، وملف `VERSION` فيه ما زال `1.1.18`.
> **الترخيص:** MIT — ملف [`LICENSE`](./LICENSE) مطابق حرفيًا لملف المشروع الأصلي.

### ما الذي تغيّر فعليًا؟

الواجهة كلها معرَّبة (2,641 مفتاحًا في `ar` و`en-US` و`zh-CN` بمجموعات مفاتيح متطابقة)، والعربية هي اللغة الافتراضية، والاتجاه RTL. الملفات التي تختلف عن المشروع الأصلي:

| الملف | التغيير |
| --- | --- |
| `frontend/src/i18n/locales/ar/` | مجلد جديد: الترجمة العربية الكاملة |
| `frontend/src/i18n/index.ts` | `ar` في نوع `Locale` وقائمة اللغات، `dirFor()`، والعنوان حسب اللغة |
| `frontend/src/i18n/backendText.ts` | تعريب النصوص التي يولّدها الخادم بالصينية (حالات المهام، الأخطاء، أسماء الأدلة المدمجة) |
| `frontend/src/style.css` | قواعد RTL: الخط، عكس الأيقونات الاتجاهية، جزر LTR للشيفرة والمعرّفات |
| `frontend/postcss-rtl-mirror.cjs` + `postcss.config.cjs` | عكس أدوات Tailwind الفيزيائية تلقائيًا تحت `[dir="rtl"]` |
| `frontend/index.html` | تعيين اللغة والاتجاه قبل أول رسم، وعنوان عربي |
| `frontend/src/components/layout/LocaleSwitcher.vue` | مبدّل لغة جديد |
| `LoginView.vue` · `AppNavRail.vue` · `CommandPalette.vue` · `MobileMoreSheet.vue` · `SettingsDisplayTab.vue` · `ComposerSnippetsPopover.vue` | تمرير النصوص عبر الترجمة بدل النص الصيني المباشر |
| `frontend/src/i18n/__tests__/i18n.spec.ts` | اختبارات مجموعة المفاتيح والقاموس العربي |
| `frontend/public/manifest.json` | اسم ووصف عربيان و`lang: ar` |
| `backend/app/services/playbook_catalog.py` · `backend/app/services/playbook_service.py` | أدلة التعاون المدمجة (7 أدلة) بالعربية بدل الصينية، مع ترحيل أسماء الصفوف القديمة في مكانها عند بدء التشغيل |
| `backend/app/core/security_headers.py` | بصمة CSP مطابقة للسكربت المضمّن في `index.html` |
| `backend/tests/test_api_hardening_polish.py` | تقسيم اختبار واحد تجاوز حد 50 سطرًا الذي يفرضه CI |
| `deploy/docker-compose.yml` | يبني هذه النسخة بدل سحب صورة المشروع الأصلي |
| `docs/screenshots/` · `README.md` · `README_AR.md` · `README_EN.md` · `README_ZH.md` | لقطات عربية ووثائق مطابقة للواقع |

ما لم يتغيّر: مسارات الخادم ونماذجه وترحيلات المخطط والمصادقة، والاختبارات الخلفية عدا الاختبار المقسوم أعلاه، وملف الترخيص. التغيير الوحيد في البيانات هو إعادة تسمية صفوف الأدلة المدمجة القديمة في مكانها عند بدء التشغيل، في `backend/app/services/playbook_service.py`؛ لا جدول ولا عمود تغيّر. موضوع قناة `#general` الافتراضي كما في المنبع، ويُعرَّب عند العرض عبر `backendText.ts`.

### ما لا يزال صينيًا

الخادم غير مُعرَّب: يخزّن نصوصًا صينية للحالات والأخطاء. الواجهة تترجم العبارات التي تعرضها (انظر `backendText.ts`)، وأي نص يولّده الخادم وغير مدرج هناك يظهر بلغته الأصلية. النصوص التي يكتبها المستخدم تبقى كما هي دائمًا.

## التشغيل

### أ) دوكر (بناء من الشيفرة)

```bash
git clone https://github.com/mdwnatrby-star/muse-hub-arabic.git && cd muse-hub-arabic
cp deploy/.env.example deploy/.env    # ضع JWT_SECRET عشوائيًا (32 حرفًا فأكثر) وكلمة مرور في ADMIN_PASSWORD
docker compose -f deploy/docker-compose.yml up -d --build
```

ثم افتح `http://<عنوان-الخادم>:8910` وسجّل الدخول بـ `ADMIN_USERNAME` و`ADMIN_PASSWORD`.

> استخدم `up -d --build`. لا تستخدم `pull`: الصورة على GHCR هي صورة المشروع الأصلي ولا تحتوي التعريب.

### ب) تشغيل محلي للتطوير

```bash
cp backend/.env.example backend/.env       # عدّل JWT_SECRET وADMIN_PASSWORD
python3 -m venv .venv && . .venv/bin/activate
pip install -r backend/requirements.txt
cd frontend && npm ci && npm run build && cd ..
cd backend && uvicorn app.main:app --host 0.0.0.0 --port 8910   # STATIC_DIR الافتراضي ../frontend/dist
```

للتحقق: `curl http://127.0.0.1:8910/api/health` يعيد `{"status":"ok","version":"1.1.18"}`.

### الاختبارات

```bash
cd frontend && npm test                 # vitest
cd backend && pytest -q                 # pytest
```

## الترخيص والفضل

كل الفضل لفريق **Muse Hub** الأصلي: [github.com/Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub).
هذه النسخة تعريب لواجهته، وتخضع لنفس ترخيص MIT.

---

<h2 id="english">English</h2>

**Muse Hub — Arabic edition.** A fork of [Mengv0320/muse-hub](https://github.com/Mengv0320/muse-hub) with a complete Arabic interface and right-to-left layout. Arabic is the default locale; Chinese and English are still switchable.

**Base:** upstream `main` at commit `1576575` (12 commits after tag `v1.1.18`; `VERSION` is still `1.1.18`). The [`LICENSE`](./LICENSE) file is byte-identical to upstream's.

**What actually changed.** The full UI translation lives in `frontend/src/i18n/locales/ar/` (2,641 keys, identical key sets across ar/zh-CN/en-US). Beyond that: `i18n/index.ts` (locale plumbing and `dirFor()`), `i18n/backendText.ts` (maps Chinese strings the backend returns), `style.css` plus a new `postcss-rtl-mirror.cjs` (RTL layout and icon mirroring), `index.html` (pre-paint language and direction, Arabic title), a new `LocaleSwitcher.vue`, six components switched from hard-coded Chinese to translation keys, `public/manifest.json`, the built-in playbooks in `backend/app/services/playbook_catalog.py` (Arabic) plus the in-place rename of upstream's legacy rows in `playbook_service.py`, the CSP hash in `backend/app/core/security_headers.py`, one backend test split to satisfy the 50-line CI gate, `deploy/docker-compose.yml` (builds this fork instead of pulling upstream's image), the docs screenshots, and these READMEs.

**What did not change:** backend routes, models, schema migrations, auth, and the backend test suite apart from that one split test. The only data change is the startup rename of upstream's Chinese built-in playbook rows in place; no table or column changed. The seeded `#general` topic is upstream's, localized at render time by `backendText.ts`.

**Known limitation:** the backend is not localized. It stores Chinese status text; the UI translates the phrases it renders, and anything not covered appears in its original language. User-authored text is never rewritten.

**Quick start (Docker, built from this source):**

```bash
git clone https://github.com/mdwnatrby-star/muse-hub-arabic.git && cd muse-hub-arabic
cp deploy/.env.example deploy/.env    # set JWT_SECRET (32+ chars) and ADMIN_PASSWORD
docker compose -f deploy/docker-compose.yml up -d --build
```

Open `http://<your-server>:8910` and sign in. Do not use `pull`: the GHCR image is upstream's and has no Arabic locale.

**Local development:** copy `backend/.env.example` to `backend/.env`, install `backend/requirements.txt`, run `npm ci && npm run build` in `frontend/`, then `uvicorn app.main:app --port 8910` from `backend/` (the default `STATIC_DIR` is `../frontend/dist`).

**Tests:** `cd frontend && npm test` and `cd backend && pytest -q`.
