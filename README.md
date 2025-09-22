## أذكاري (عداد الذكر، الأذكار، الأدعية)

تطبيق ويب مبني بـ Next.js يعرض:
- عدّاد للذكر مع حفظ محلي.
- أذكار منسّقة (صباح/مساء/النوم/بعد الصلاة... إلخ) قابلة للاختيار من Select مع بحث.
- صفحة الأدعية مع بحث نصّي وتصنيفات في Select قابل للبحث.
- وضع ليلي/نهاري مع حفظ التفضيل.

اللغة عربية بالكامل مع اتجاه RTL وخط Cairo.

## المزايا
- App Router + TypeScript + Tailwind (v4 عبر @import tailwindcss).
- SEO: `metadata`, `sitemap.xml`, `robots.txt`, OG.
- API داخلي يقرأ من `public/adkar.json` ويوحّد الصيغة.
- مكوّن `TopBar` يحتوي رجوع + رابط الرئيسية + تبديل الثيم.
- مكوّن `SearchableSelect` يجمع البحث والاختيار في عنصر واحد.

## تشغيل محلي
1) تثبيت الاعتمادات:
```bash
npm i
```
2) التشغيل:
```bash
npm run dev
```
افتح `http://localhost:3000`.

## هيكلة المشروع المختصرة
```
src/
  app/
    api/
      adhkar/route.ts     # API للأذكار من adkar.json (مع ?section=)
      duas/route.ts       # API للأدعية من adkar.json
    adhkar/page.tsx       # صفحة الأذكار مع Select قابل للبحث + عدادات
    duas/page.tsx         # صفحة الأدعية مع بحث + Select قابل للبحث
    counter/page.tsx      # عداد الذكر مع حفظ في localStorage
    layout.tsx            # تخطيط عام + TopBar + خط Cairo + RTL
    globals.css           # الثيم والألوان والخطوط
  components/
    TopBar.tsx            # شريط علوي (رجوع/الرئيسية/الثيم)
    SearchableSelect.tsx  # عنصر اختيار مع بحث
  lib/
    adkarData.ts          # قراءة وتحويل adkar.json لصيغة موحّدة
public/
  adkar.json              # مصدر البيانات (الأذكار والأدعية)
```

## مصدر البيانات (adkar.json)
الملف يحتوي كائنًا مفاتيحه أقسام مثل:
- "أذكار الصباح"، "أذكار المساء"، "أذكار النوم"، "أذكار بعد السلام من الصلاة المفروضة"...
- "أدعية قرآنية"، "أدعية الأنبياء"، إلخ.

كل عنصر داخل كل قسم له البنية:
```json
{
  "category": "أذكار الصباح",
  "count": "3",
  "description": "نص اختياري",
  "reference": "مصدر/مرجع اختياري",
  "content": "نص الذكر/الدعاء"
}
```
ملاحظات:
- الحقل `count` نصي وقد يحتوي أصفار بادئة، وسيتم تحويله إلى رقم.
- يمكن إضافة/حذف/تعديل الأقسام بحرية، وسيتم جلبها تلقائيًا في الواجهة.

## نقاط الـAPI
- GET `/api/adhkar`
  - يعيد: `{ source, sections, morning?, evening? }`
  - `sections`: قائمة الأقسام من نوع "أذكار ...".
  - متوافق رجعيًا بإرجاع `morning` و`evening` عند عدم تمرير section.
- GET `/api/adhkar?section=اسم_القسم`
  - يعيد: `{ source, sections, items }` حيث `items` عناصر القسم المطلوب.
- GET `/api/duas`
  - يعيد: `{ source, categories, items }` الأقسام التي تبدأ بـ "أدعية ...".

## الثيم (نهاري/ليلي)
- يُخزَّن في `localStorage` كمفتاح `theme` بقيم `light` أو `dark`.
- يُطبّق عبر `data-theme` على عنصر `html` لتحكم ألوان CSS.

## إمكانية الوصول (A11y)
- اتجاه RTL ولغة `lang="ar"` في `html`.
- أزرار لها `aria-label` حيث يلزم.
- تباين ألوان مناسب للوضعين.

## تحسينات مقترحة مستقبلًا
- إضافة PWA (Manifest + Service Worker) ليعمل بدون إنترنت.
- توليد OG Image ديناميكي.
- كاش للقراءة من `adkar.json` لتقليل I/O.
- تمييز/إبراز نتائج البحث، وتأخير (debounce) لمدخلات البحث.

## النشر
- يدعم النشر على Vercel مباشرة.
- حدّث `metadataBase` في `src/app/layout.tsx` إلى نطاقك بدل `https://example.com`.

## رخصة
الشفرة مفتوحة، بيانات الأذكار/الأدعية وفق مصادرها الشرعية. يُستحسن مراجعتها قبل الإنتاج.
