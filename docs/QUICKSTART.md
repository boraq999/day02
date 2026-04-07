# 🚀 دليل البدء السريع

## 1️⃣ التثبيت والإعداد

```bash
# تثبيت المكتبات
npm install

# إنشاء قاعدة البيانات
mysql -u root -p
CREATE DATABASE delivery_db;
exit;

# تعديل ملف .env
# قم بتعديل بيانات الاتصال بقاعدة البيانات

# إضافة البيانات التجريبية
npm run seed

# تشغيل الخادم
npm run dev
```

## 2️⃣ اختبار API

### تسجيل الدخول كمدير

```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@delivery.com",
  "password": "admin123"
}
```

الرد سيحتوي على `token` استخدمه في جميع الطلبات التالية:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### إنشاء شحنة (كمتجر)

```bash
# تسجيل الدخول كمتجر أولاً
POST http://localhost:5000/api/auth/login
{
  "email": "store@example.com",
  "password": "store123"
}

# ثم إنشاء شحنة
POST http://localhost:5000/api/store/shipments
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "recipientName": "أحمد محمد",
  "recipientPhone": "0501234567",
  "recipientAddress": "شارع العليا، الرياض",
  "zoneId": 1,
  "codAmount": 500,
  "isFragile": false,
  "notes": "يرجى التوصيل صباحاً",
  "items": [
    {
      "itemName": "هاتف ذكي",
      "quantity": 1,
      "unitPrice": 500,
      "totalPrice": 500
    }
  ]
}
```

### طلب تجميع (كمتجر)

```bash
POST http://localhost:5000/api/store/pickup
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "type": "scheduled",
  "scheduledDate": "2024-12-25",
  "estimatedShipments": 5,
  "notes": "لدي 5 شحنات جاهزة"
}
```

### قبول مهمة تجميع (كمندوب تجميع)

```bash
# تسجيل الدخول كمندوب تجميع
POST http://localhost:5000/api/auth/login
{
  "email": "picker@delivery.com",
  "password": "picker123"
}

# عرض المهام
GET http://localhost:5000/api/picker/tasks
Authorization: Bearer PICKER_TOKEN

# قبول مهمة
PUT http://localhost:5000/api/picker/tasks/1/accept
Authorization: Bearer PICKER_TOKEN

# بدء التجميع
PUT http://localhost:5000/api/picker/tasks/1/start
Authorization: Bearer PICKER_TOKEN

# إكمال التجميع
PUT http://localhost:5000/api/picker/tasks/1/complete
Authorization: Bearer PICKER_TOKEN
Content-Type: application/json

{
  "actualShipments": 5,
  "notes": "تم التجميع بنجاح"
}
```

### استلام شحنة في المخزن (كأمين مخزن)

```bash
# تسجيل الدخول كأمين مخزن
POST http://localhost:5000/api/auth/login
{
  "email": "warehouse@delivery.com",
  "password": "warehouse123"
}

# عرض الشحنات الواردة
GET http://localhost:5000/api/warehouse/inbound
Authorization: Bearer WAREHOUSE_TOKEN

# استلام شحنة
PUT http://localhost:5000/api/warehouse/receive/1
Authorization: Bearer WAREHOUSE_TOKEN
Content-Type: application/json

{
  "warehouseId": 1,
  "aisle": "A1",
  "shelf": "S5"
}

# عرض المخزون
GET http://localhost:5000/api/warehouse/inventory
Authorization: Bearer WAREHOUSE_TOKEN

# صرف شحنة
PUT http://localhost:5000/api/warehouse/release/1
Authorization: Bearer WAREHOUSE_TOKEN
```

### إنشاء قائمة سير (كمدير توصيل)

```bash
# تسجيل الدخول كمدير توصيل
POST http://localhost:5000/api/auth/login
{
  "email": "dispatcher@delivery.com",
  "password": "dispatcher123"
}

# عرض الشحنات الجاهزة
GET http://localhost:5000/api/dispatcher/ready
Authorization: Bearer DISPATCHER_TOKEN

# إنشاء قائمة سير
POST http://localhost:5000/api/dispatcher/runsheets
Authorization: Bearer DISPATCHER_TOKEN
Content-Type: application/json

{
  "driverId": 6,
  "shipmentIds": [1, 2, 3],
  "date": "2024-12-25"
}
```

### تسليم شحنة (كمندوب توصيل)

```bash
# تسجيل الدخول كمندوب توصيل
POST http://localhost:5000/api/auth/login
{
  "email": "driver@delivery.com",
  "password": "driver123"
}

# عرض قائمة السير
GET http://localhost:5000/api/driver/runsheet
Authorization: Bearer DRIVER_TOKEN

# تسليم شحنة
PUT http://localhost:5000/api/driver/shipments/1/deliver
Authorization: Bearer DRIVER_TOKEN
Content-Type: application/json

{
  "recipientName": "أحمد محمد",
  "codCollected": 500,
  "notes": "تم التسليم بنجاح"
}

# توريد النقدية
POST http://localhost:5000/api/driver/remittance
Authorization: Bearer DRIVER_TOKEN
Content-Type: application/json

{
  "runsheetId": 1,
  "totalAmount": 1500,
  "notes": "توريد نقدية اليوم"
}
```

## 3️⃣ حالات الشحنة

```
CREATED → PICKUP_REQUESTED → PICKUP_ASSIGNED → PICKED_UP
       → IN_WAREHOUSE → DISPATCHED → OUT_FOR_DELIVERY → DELIVERED ✅
```

## 4️⃣ الأدوار والصلاحيات

| الدور | البريد الإلكتروني | كلمة المرور |
|------|-------------------|-------------|
| Admin | admin@delivery.com | admin123 |
| Store | store@example.com | store123 |
| Picker | picker@delivery.com | picker123 |
| Warehouse | warehouse@delivery.com | warehouse123 |
| Dispatcher | dispatcher@delivery.com | dispatcher123 |
| Driver | driver@delivery.com | driver123 |

## 5️⃣ نصائح مهمة

- استخدم Postman أو Thunder Client لاختبار API
- احفظ الـ tokens بعد تسجيل الدخول
- تأكد من تشغيل MySQL قبل بدء الخادم
- راجع ملف README.md للمزيد من التفاصيل

## 6️⃣ الخدمات الجديدة (Exchanges, Subscriptions, Finance)

### طلب استبدال (كمتجر)

```bash
# طلب استبدال شحنة
POST http://localhost:5000/api/exchanges/request
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "originalShipmentId": 1,
  "reason": "المنتج لا يطابق المواصفات - العميل يريد استبدال",
  "notes": "يرجى الاستبدال في أقرب وقت"
}

# عرض طلبات الاستبدال الخاصة بي
GET http://localhost:5000/api/exchanges/my-exchanges
Authorization: Bearer STORE_TOKEN
```

### إدارة الاستبدالات (كمدير)

```bash
# عرض جميع طلبات الاستبدال
GET http://localhost:5000/api/exchanges
Authorization: Bearer ADMIN_TOKEN

# اعتماد طلب استبدال
PUT http://localhost:5000/api/exchanges/1/approve
Authorization: Bearer ADMIN_TOKEN

# رفض طلب استبدال
PUT http://localhost:5000/api/exchanges/1/reject
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "reason": "الشحنة لا تستوفي شروط الاستبدال"
}
```

### إدارة الاشتراكات

```bash
# عرض جميع خطط الاشتراك (متاح للجميع)
GET http://localhost:5000/api/subscriptions/plans

# عرض خطة محددة
GET http://localhost:5000/api/subscriptions/plans/1

# إنشاء خطة اشتراك جديدة (كمدير)
POST http://localhost:5000/api/subscriptions/plans
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "name": "الباقة الذهبية",
  "monthlyFee": 1500,
  "includedShipments": 300,
  "freePickups": 15,
  "discountPercentage": 20,
  "features": {
    "prioritySupport": true,
    "dedicatedDriver": true
  }
}

# تحديث خطة اشتراك (كمدير)
PUT http://localhost:5000/api/subscriptions/plans/1
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "monthlyFee": 1800,
  "discountPercentage": 25
}

# تفعيل اشتراك لمتجر (كمدير)
POST http://localhost:5000/api/subscriptions/subscribe
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "storeId": 1,
  "planId": 2,
  "startDate": "2024-01-01",
  "endDate": "2024-12-31"
}

# عرض اشتراكي الحالي (كمتجر)
GET http://localhost:5000/api/subscriptions/my-subscription
Authorization: Bearer STORE_TOKEN

# إلغاء اشتراك (كمدير)
PUT http://localhost:5000/api/subscriptions/1/cancel
Authorization: Bearer ADMIN_TOKEN
```

### النظام المالي

```bash
# عرض محفظتي (أي دور)
GET http://localhost:5000/api/finance/wallet
Authorization: Bearer YOUR_TOKEN

# إنشاء تسوية لمتجر (كمدير)
POST http://localhost:5000/api/finance/settlements/generate
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "storeId": 1,
  "periodStart": "2024-01-01",
  "periodEnd": "2024-01-31"
}

# اعتماد تسوية (كمدير)
PUT http://localhost:5000/api/finance/settlements/1/approve
Authorization: Bearer ADMIN_TOKEN

# عرض تسوياتي (كمتجر)
GET http://localhost:5000/api/finance/settlements
Authorization: Bearer STORE_TOKEN

# عرض سجل التوريدات (كسائق)
GET http://localhost:5000/api/finance/remittances
Authorization: Bearer DRIVER_TOKEN

# عرض جميع التسويات (كمدير)
GET http://localhost:5000/api/finance/admin/settlements
Authorization: Bearer ADMIN_TOKEN

# عرض جميع التوريدات (كمدير)
GET http://localhost:5000/api/finance/admin/remittances
Authorization: Bearer ADMIN_TOKEN
```

## 7️⃣ استكشاف الأخطاء

### خطأ في الاتصال بقاعدة البيانات
```bash
# تأكد من تشغيل MySQL
# تحقق من بيانات الاتصال في .env
```

### خطأ في المصادقة
```bash
# تأكد من إضافة Authorization header
# تحقق من صلاحية الـ token
```

### خطأ في الصلاحيات
```bash
# تأكد من استخدام الدور الصحيح
# بعض الـ endpoints تحتاج دور معين
```

## 8️⃣ واجهة اختبار API (الطريقة الأسهل!)

بدلاً من استخدام Postman، يمكنك استخدام واجهة الاختبار المدمجة:

```bash
# بعد تشغيل الخادم
npm run dev

# افتح المتصفح
http://localhost:5000
```

### مميزات الواجهة:
- ✅ تسجيل دخول سهل مع أزرار ملء سريع
- ✅ 50+ endpoint جاهز للاختبار
- ✅ واجهة عربية احترافية
- ✅ عرض Response مع JSON Pretty Print
- ✅ نسخ cURL Commands
- ✅ تصميم Responsive

### خطوات الاستخدام:
1. اضغط على زر **Store** (أو أي دور آخر)
2. اضغط **تسجيل الدخول**
3. اختر Endpoint من القائمة
4. عدّل البيانات إذا لزم
5. اضغط **إرسال الطلب**
6. شاهد النتيجة!

للمزيد من التفاصيل، راجع:
- **[docs/API_TESTER_README.md](API_TESTER_README.md)** - دليل شامل
- **[docs/USAGE_GUIDE.md](USAGE_GUIDE.md)** - دليل مصور

## 9️⃣ الخدمات المتوفرة (Services)

النظام يحتوي على 11 خدمة متكاملة:

| الخدمة | الوصف |
|--------|-------|
| **auth.service** | المصادقة وتسجيل الدخول |
| **shipment.service** | إدارة الشحنات |
| **pickup.service** | إدارة التجميع |
| **warehouse.service** | إدارة المخزن |
| **delivery.service** | إدارة التوصيل |
| **finance.service** | النظام المالي |
| **exchange.service** | إدارة الاستبدالات |
| **runsheet.service** | إدارة قوائم السير |
| **subscription.service** | إدارة الاشتراكات |
| **notification.service** | إدارة الإشعارات |

## 🔟 API Endpoints الكاملة

### ملخص سريع:
```
Auth:          2 endpoints
Admin:         9 endpoints
Store:         8 endpoints
Picker:        4 endpoints
Warehouse:     4 endpoints
Dispatcher:    6 endpoints
Driver:        5 endpoints
Exchanges:     4 endpoints
Subscriptions: 7 endpoints
Finance:       7 endpoints
───────────────────────
الإجمالي:      50+ endpoints
```

## 📞 الدعم

للمزيد من المساعدة، راجع:
- **[README.md](../README.md)** - الوثائق الكاملة
- **[API_EXAMPLES.md](API_EXAMPLES.md)** - أمثلة تفصيلية
- **[API_TESTER_README.md](API_TESTER_README.md)** - دليل واجهة الاختبار
- **[USAGE_GUIDE.md](USAGE_GUIDE.md)** - دليل مصور
- **[SUMMARY.md](SUMMARY.md)** - ملخص شامل

---

## 🎉 نصائح إضافية

### للمبتدئين:
1. ابدأ بواجهة API Tester (أسهل طريقة)
2. جرب دورة حياة شحنة كاملة
3. استكشف الأدوار المختلفة

### للمطورين:
1. استخدم Postman Collection المرفق
2. راجع الأمثلة في API_EXAMPLES.md
3. اقرأ الكود في src/services/

### للاختبار السريع:
```bash
# دورة حياة شحنة كاملة في 5 دقائق:
1. افتح http://localhost:5000
2. سجل دخول كـ Store
3. أنشئ شحنة
4. سجل دخول كـ Picker → قبول مهمة
5. سجل دخول كـ Warehouse → استلام شحنة
6. سجل دخول كـ Dispatcher → إنشاء قائمة سير
7. سجل دخول كـ Driver → تسليم شحنة
```

**استمتع بالاستخدام! 🚀**
