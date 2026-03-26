# Toll Gates (بوابات)

منصة ويب احترافية باستخدام **Next.js 15.5**، **React 19**، **TypeScript**، **Tailwind CSS v4**.

## المتطلبات

- Node.js 20+
- npm (أو pnpm/yarn)

## التشغيل محلياً

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

## البناء للإنتاج

```bash
npm run build
npm run start
```

## حالة البيئة (آخر مسح)

| البند | الحالة |
|--------|--------|
| **مسار المشروع على الجهاز** | `E:\toll-gates` (بسبب امتلاء قرص `C:` سابقاً) |
| **قرص C:** | غالباً بلا مساحة حرة — يُنصح بتحرير مساحة للمستخدم و`Temp` |
| **GitHub** | `https://github.com/wasalstor-web/toll-gates` — الفرع `main` متزامن |
| **البناء** | `npm run build` ناجح (Next.js 15.5.x) |
| **الاعتماديات (إنتاج)** | `npm audit --omit=dev` — 0 ثغرات وقت المسح |
| **Hostinger (MCP في Cursor)** | يتطلب مصادقة API في إعدادات MCP؛ النشر اليدوي عبر hPanel موثّق في `docs/HOSTINGER.md` |
| **CI** | GitHub Actions: lint + build على كل push/PR لـ `main` |

## GitHub

المستودع مرتبط بحساب **wasalstor-web**. للمساهمات: فرع `feature/*` ثم Pull Request.

## النشر على Hostinger

راجع [docs/HOSTINGER.md](docs/HOSTINGER.md).

## الترخيص

خاص بالمشروع — عدّل حسب سياسة مؤسستك.
