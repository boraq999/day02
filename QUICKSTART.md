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

## 6️⃣ استكشاف الأخطاء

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

## 📞 الدعم

للمزيد من المساعدة، راجع:
- README.md - الوثائق الكاملة
- prompt.md - المواصفات التفصيلية
