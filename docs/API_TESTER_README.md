# 🎨 واجهة اختبار API - دليل الاستخدام

## 📋 نظرة عامة

واجهة اختبار شاملة وسهلة الاستخدام لنظام توصيل الطلبات B2B، مبنية بـ **HTML + CSS + JavaScript فقط** (بدون أي Framework).

## ✨ المميزات

### 1. صفحة تسجيل الدخول
- ✅ حقول Email + Password
- ✅ اختيار الدور من قائمة منسدلة
- ✅ أزرار ملء سريع لجميع الأدوار (للاختبار)
- ✅ إمكانية تغيير Base URL
- ✅ حفظ الـ Token تلقائياً في localStorage

### 2. Dashboard احترافي
- ✅ شريط علوي يعرض اسم المستخدم والدور
- ✅ قائمة جانبية منظمة حسب الأدوار
- ✅ أقسام قابلة للطي (Collapsible)
- ✅ تصميم Responsive

### 3. واجهة اختبار API
- ✅ عرض Method بألوان مميزة (GET أخضر، POST أزرق، PUT برتقالي، DELETE أحمر)
- ✅ عرض URL الكامل مع إمكانية النسخ
- ✅ حقل Authorization Token (يملأ تلقائياً)
- ✅ حقول ديناميكية للـ Body (JSON)
- ✅ Query Parameters مع Checkboxes
- ✅ زر إرسال الطلب
- ✅ عرض Response مع:
  - Status Code بألوان (أخضر للنجاح، أحمر للخطأ)
  - Response Time بالميلي ثانية
  - Response Body مع JSON Pretty Print
- ✅ نسخ Response
- ✅ نسخ cURL Command

### 4. تجربة مستخدم ممتازة
- ✅ Loading Spinner أثناء الطلبات
- ✅ Toast Notifications للنجاح والأخطاء
- ✅ تصميم حديث مع Tailwind CSS
- ✅ أيقونات Font Awesome
- ✅ Animations سلسة
- ✅ Hover Effects

## 🚀 كيفية الاستخدام

### 1. تشغيل الخادم

```bash
# تأكد من تشغيل Backend أولاً
npm run dev
```

### 2. فتح الواجهة

افتح المتصفح وانتقل إلى:
```
http://localhost:5000
```

أو:
```
http://localhost:5000/api-tester
```

### 3. تسجيل الدخول

#### الطريقة السريعة (للاختبار):
اضغط على أحد الأزرار الملونة:
- **Admin** - للمدير
- **Store** - للمتجر
- **Picker** - لمندوب التجميع
- **Warehouse** - لأمين المخزن
- **Dispatcher** - لمدير التوصيل
- **Driver** - لمندوب التوصيل

ثم اضغط "تسجيل الدخول"

#### الطريقة اليدوية:
أدخل البيانات يدوياً:

| الدور | البريد | كلمة المرور |
|------|--------|-------------|
| Admin | admin@delivery.com | admin123 |
| Store | store@example.com | store123 |
| Picker | picker@delivery.com | picker123 |
| Warehouse | warehouse@delivery.com | warehouse123 |
| Dispatcher | dispatcher@delivery.com | dispatcher123 |
| Driver | driver@delivery.com | driver123 |

### 4. اختبار API

1. **اختر Endpoint** من القائمة الجانبية
2. **راجع البيانات**:
   - URL
   - Authorization Token (يملأ تلقائياً)
   - Request Body (إذا كان POST/PUT)
   - Query Parameters (إذا وجدت)
3. **عدّل البيانات** حسب الحاجة
4. **اضغط "إرسال الطلب"**
5. **شاهد النتيجة**:
   - Status Code
   - Response Time
   - Response Body

### 5. نسخ البيانات

- **نسخ URL**: اضغط على أيقونة النسخ بجانب URL
- **نسخ Response**: اضغط زر "نسخ" في قسم Response
- **نسخ cURL**: اضغط زر "نسخ cURL" لنسخ الأمر الكامل

## 📁 هيكل الملفات

```
public/
├── index.html      # الواجهة الرئيسية
├── style.css       # التنسيقات الإضافية
└── script.js       # المنطق الكامل
```

## 🎨 التصميم

### الألوان
- **Primary**: أزرق غامق (#1e40af)
- **Secondary**: أخضر (#059669)
- **Danger**: أحمر (#dc2626)

### الأيقونات
- Font Awesome 6.4.0

### Framework
- Tailwind CSS (عبر CDN)

## 🔧 الميزات التقنية

### 1. إدارة الحالة
- استخدام localStorage لحفظ:
  - Token
  - بيانات المستخدم
  - Base URL

### 2. API Endpoints
جميع الـ Endpoints مُعرّفة في `script.js` في كائن `API_ENDPOINTS`:
- Auth (2 endpoints)
- Admin (9 endpoints)
- Store (8 endpoints)
- Picker (4 endpoints)
- Warehouse (4 endpoints)
- Dispatcher (6 endpoints)
- Driver (5 endpoints)

**إجمالي: 38 endpoint**

### 3. Dynamic Forms
- Body يملأ تلقائياً بأمثلة جاهزة
- Query Parameters ديناميكية
- Validation للـ JSON

### 4. Error Handling
- معالجة أخطاء الشبكة
- معالجة أخطاء JSON
- رسائل واضحة للمستخدم

## 📱 Responsive Design

الواجهة تعمل بشكل ممتاز على:
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px)
- ✅ Tablet (768px)
- ✅ Mobile (375px)

## 🎯 حالات الاستخدام

### 1. اختبار تسجيل الدخول
```
1. اختر "تسجيل الدخول" من قسم Auth
2. أدخل البيانات في Body
3. اضغط إرسال
4. انسخ الـ Token من Response
```

### 2. إنشاء شحنة (Store)
```
1. سجل دخول كـ Store
2. اختر "إنشاء شحنة"
3. عدّل البيانات في Body
4. اضغط إرسال
5. شاهد الشحنة المُنشأة
```

### 3. قبول مهمة تجميع (Picker)
```
1. سجل دخول كـ Picker
2. اختر "عرض المهام" لرؤية المهام المتاحة
3. اختر "قبول مهمة"
4. عدّل ID في URL
5. اضغط إرسال
```

### 4. تسليم شحنة (Driver)
```
1. سجل دخول كـ Driver
2. اختر "قائمة السير اليومية"
3. اختر "تسليم شحنة"
4. أدخل بيانات التسليم في Body
5. اضغط إرسال
```

## 🔐 الأمان

- ✅ Token يُحفظ في localStorage
- ✅ Token يُرسل في Authorization Header
- ✅ Logout ينظف localStorage
- ✅ لا يتم حفظ كلمات المرور

## 🐛 استكشاف الأخطاء

### المشكلة: "خطأ في الاتصال بالخادم"
**الحل**: تأكد من تشغيل Backend على المنفذ 5000

### المشكلة: "401 Unauthorized"
**الحل**: 
1. تأكد من تسجيل الدخول
2. تحقق من Token في حقل Authorization
3. جرب تسجيل الدخول مرة أخرى

### المشكلة: "خطأ في صيغة JSON"
**الحل**: تحقق من صحة JSON في حقل Body

### المشكلة: Base URL خاطئ
**الحل**: عدّل Base URL في صفحة Login

## 💡 نصائح

1. **استخدم Quick Fill**: أسرع طريقة لتسجيل الدخول
2. **احفظ Responses**: انسخ الـ IDs من Responses لاستخدامها في طلبات أخرى
3. **جرب الأدوار المختلفة**: كل دور له endpoints مختلفة
4. **استخدم cURL**: انسخ أمر cURL للاختبار من Terminal
5. **راقب Console**: افتح Developer Tools لرؤية التفاصيل

## 🎓 أمثلة عملية

### مثال 1: دورة حياة شحنة كاملة

```
1. Store: إنشاء شحنة
2. Store: طلب تجميع
3. Picker: قبول مهمة التجميع
4. Picker: إكمال التجميع
5. Warehouse: استلام الشحنة
6. Warehouse: صرف الشحنة
7. Dispatcher: إنشاء قائمة سير
8. Driver: تسليم الشحنة
```

### مثال 2: إدارة المستخدمين (Admin)

```
1. Admin: عرض المستخدمين
2. Admin: إنشاء مستخدم جديد
3. Admin: تحديث مستخدم
```

## 🚀 التطويرات المستقبلية

- [ ] History للطلبات السابقة
- [ ] Collections لحفظ مجموعات من الطلبات
- [ ] Environment Variables
- [ ] Dark Mode
- [ ] Export/Import Collections
- [ ] Request Chaining
- [ ] Auto-refresh Token

## 📞 الدعم

للمزيد من المساعدة:
- راجع `API_EXAMPLES.md`
- راجع `QUICKSTART.md`
- راجع `README.md`

---

**استمتع باختبار API! 🎉**
