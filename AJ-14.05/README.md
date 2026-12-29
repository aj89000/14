# AJ-14.05 — Clean Host

واجهة AJ مستقلة عن محرك التشغيل. ملفات المحرك الأصلية محفوظة في `UPSTREAM/`، مع الاحتفاظ بترخيص المصدر وملفاته.

## Firmware scope

- **9.00–14.02:** مسارات المحرك المضمّن.
- **14.04:** مسار مضمّن، لكن المصدر يذكر أن PS4 Pro غير مدعوم حالياً.
- **14.05:** مسار مجتمعي تجريبي باستخدام GoldHEN v2.4b19.3. توجد إفادة اختبار على PS4 Slim، ولا يوجد تحقق شامل لجميع الطرازات.

الإصدار 14.03 غير مدرج ضمن المسارات المضمّنة.

## 14.05 reliability patch

أُضيفت تغييرات طلب الدمج المنشور رقم 2 في مستودع المصدر: تحسين مسار الاتصال، معالجة حالات التوقف، منع أحد مسارات فشل DCE، وإصلاح إعادة المحاولة. طلب الدمج ما زال مفتوحاً في المصدر؛ لذلك تُعامل هذه التعديلات على أنها تجريبية إلى أن تختبر على الجهاز.

## Offline cache

لأول استخدام على 14.05، افتح الصفحة مع اتصال الإنترنت واترك عملية التخزين المؤقت تكتمل. يجب تخزين صفحة 14.05 وملفاتها كذلك قبل الاعتماد على التشغيل دون اتصال.

## Verification status

- تم استيراد ملفات المصدر كما هي إلى مجلد `UPSTREAM/`.
- تغييرات الواجهة مخزنة في ملفات منفصلة `aj-ui.css` و`aj-bridge.js`.
- لم يتم اختبار التشغيل على جهاز PS4 فعلي في هذه البيئة.
- محاولة إغلاق المتصفح بعد نجاح GoldHEN تعتمد على سماح متصفح PS4 باستدعاء `window.close()`، ولا يمكن ضمانها دون اختبار فعلي.

راجع `UPSTREAM/README.md` و`UPSTREAM/LICENSE` لمصدر المحرك وشروطه.
 
## Startup behavior

For the listed 9.00–14.02 routes, the AJ page starts a three-second countdown automatically. The 14.04 and 14.05 routes require a manual press of **ابدأ التشغيل** after the compatibility warning; both still use the three-second cancellable countdown. This avoids silently starting a route that has a documented model limitation or experimental status.
