# 📖 أمثلة استخدام API

## 🔐 المصادقة

جميع الطلبات (ما عدا Login) تحتاج إلى Authorization Header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 👤 Auth APIs

### تسجيل الدخول
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "store@example.com",
  "password": "store123"
}
```

**الرد:**
```json
{
  "success": true,
  "message": "تم تسجيل الدخول بنجاح",
  "data": {
    "user": {
      "id": 2,
      "name": "متجر الإلكترونيات",
      "email": "store@example.com",
      "role": "store"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### عرض الملف الشخصي
```http
GET /api/auth/profile
Authorization: Bearer YOUR_TOKEN
```

---

## 🏪 Store APIs

### إنشاء شحنة
```http
POST /api/store/shipments
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "recipientName": "أحمد محمد علي",
  "recipientPhone": "0501234567",
  "recipientAddress": "شارع العليا، حي السليمانية، الرياض",
  "zoneId": 1,
  "codAmount": 1500.50,
  "isFragile": true,
  "notes": "يرجى التوصيل صباحاً قبل الساعة 12",
  "items": [
    {
      "itemName": "هاتف ذكي سامسونج",
      "quantity": 1,
      "unitPrice": 1200,
      "totalPrice": 1200
    },
    {
      "itemName": "سماعات بلوتوث",
      "quantity": 2,
      "unitPrice": 150,
      "totalPrice": 300
    }
  ]
}
```

**الرد:**
```json
{
  "success": true,
  "message": "تم إنشاء الشحنة بنجاح",
  "data": {
    "id": 1,
    "waybillNumber": "WB-L8X9K2-A1B2C3D4",
    "storeId": 1,
    "recipientName": "أحمد محمد علي",
    "recipientPhone": "0501234567",
    "recipientAddress": "شارع العليا، حي السليمانية، الرياض",
    "zoneId": 1,
    "status": "created",
    "type": "normal",
    "codAmount": "1500.50",
    "deliveryFee": "20.00",
    "isFragile": true,
    "items": [...]
  }
}
```

### عرض جميع الشحنات
```http
GET /api/store/shipments
Authorization: Bearer STORE_TOKEN

# مع فلاتر
GET /api/store/shipments?status=delivered&type=normal
```

### عرض شحنة محددة
```http
GET /api/store/shipments/WB-L8X9K2-A1B2C3D4
Authorization: Bearer STORE_TOKEN
```

### طلب تجميع مجدول
```http
POST /api/store/pickup
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "type": "scheduled",
  "scheduledDate": "2024-12-25T10:00:00Z",
  "estimatedShipments": 10,
  "notes": "لدي 10 شحنات جاهزة للتجميع"
}
```

### طلب تجميع مستعجل
```http
POST /api/store/pickup
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "type": "urgent",
  "scheduledDate": "2024-12-20T14:00:00Z",
  "estimatedShipments": 3,
  "notes": "شحنات مستعجلة - يرجى التجميع اليوم"
}
```

### عرض المحفظة
```http
GET /api/store/wallet
Authorization: Bearer STORE_TOKEN
```

**الرد:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "userId": 2,
    "balance": "5000.00",
    "pendingBalance": "1500.00",
    "totalEarned": "10000.00",
    "totalWithdrawn": "5000.00"
  }
}
```

### عرض التسويات
```http
GET /api/store/settlements
Authorization: Bearer STORE_TOKEN
```

### طلب استبدال
```http
POST /api/store/exchanges
Authorization: Bearer STORE_TOKEN
Content-Type: application/json

{
  "originalShipmentId": 5,
  "reason": "المنتج لا يطابق المواصفات - العميل يريد استبدال"
}
```

---

## 📦 Picker APIs

### عرض المهام المتاحة
```http
GET /api/picker/tasks
Authorization: Bearer PICKER_TOKEN
```

### قبول مهمة
```http
PUT /api/picker/tasks/1/accept
Authorization: Bearer PICKER_TOKEN
```

### بدء التجميع
```http
PUT /api/picker/tasks/1/start
Authorization: Bearer PICKER_TOKEN
```

### إكمال التجميع
```http
PUT /api/picker/tasks/1/complete
Authorization: Bearer PICKER_TOKEN
Content-Type: application/json

{
  "actualShipments": 8,
  "notes": "تم تجميع 8 شحنات من أصل 10 - شحنتان غير جاهزتان"
}
```

---

## 🏭 Warehouse APIs

### عرض الشحنات الواردة
```http
GET /api/warehouse/inbound
Authorization: Bearer WAREHOUSE_TOKEN
```

### استلام شحنة
```http
PUT /api/warehouse/receive/1
Authorization: Bearer WAREHOUSE_TOKEN
Content-Type: application/json

{
  "warehouseId": 1,
  "aisle": "A3",
  "shelf": "S12"
}
```

### عرض المخزون
```http
GET /api/warehouse/inventory
Authorization: Bearer WAREHOUSE_TOKEN

# مع فلاتر
GET /api/warehouse/inventory?zoneId=1
```

### صرف شحنة
```http
PUT /api/warehouse/release/1
Authorization: Bearer WAREHOUSE_TOKEN
```

---

## 🚚 Dispatcher APIs

### عرض الشحنات الجاهزة للتوصيل
```http
GET /api/dispatcher/ready
Authorization: Bearer DISPATCHER_TOKEN

# مع فلتر المنطقة
GET /api/dispatcher/ready?zoneId=1
```

### تعيين شحنة لسائق
```http
POST /api/dispatcher/assign
Authorization: Bearer DISPATCHER_TOKEN
Content-Type: application/json

{
  "shipmentId": 1,
  "driverId": 6
}
```

### تعديل أجرة التوصيل
```http
PUT /api/dispatcher/fee/1
Authorization: Bearer DISPATCHER_TOKEN
Content-Type: application/json

{
  "deliveryFee": 35.00
}
```

### إنشاء قائمة سير
```http
POST /api/dispatcher/runsheets
Authorization: Bearer DISPATCHER_TOKEN
Content-Type: application/json

{
  "driverId": 6,
  "shipmentIds": [1, 2, 3, 4, 5],
  "date": "2024-12-25",
  "notes": "قائمة سير المنطقة الشمالية"
}
```

### عرض قوائم السير
```http
GET /api/dispatcher/runsheets
Authorization: Bearer DISPATCHER_TOKEN

# مع فلاتر
GET /api/dispatcher/runsheets?status=open&driverId=6
```

### إغلاق قائمة سير
```http
PUT /api/dispatcher/runsheets/1/close
Authorization: Bearer DISPATCHER_TOKEN
```

---

## 🚗 Driver APIs

### عرض قائمة السير اليومية
```http
GET /api/driver/runsheet
Authorization: Bearer DRIVER_TOKEN
```

**الرد:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "code": "RS-20241225-A1B2",
    "driverId": 6,
    "status": "open",
    "date": "2024-12-25",
    "totalShipments": 5,
    "deliveredShipments": 0,
    "returnedShipments": 0,
    "totalCOD": "7500.00",
    "collectedCOD": "0.00",
    "shipments": [...]
  }
}
```

### تسليم شحنة
```http
PUT /api/driver/shipments/1/deliver
Authorization: Bearer DRIVER_TOKEN
Content-Type: application/json

{
  "recipientName": "أحمد محمد علي",
  "codCollected": 1500.50,
  "notes": "تم التسليم بنجاح - العميل راضٍ",
  "photo": "path/to/photo.jpg"
}
```

### إرجاع شحنة (فشل التوصيل)
```http
PUT /api/driver/shipments/2/return
Authorization: Bearer DRIVER_TOKEN
Content-Type: application/json

{
  "failureReason": "العميل غير متواجد",
  "notes": "تم الاتصال 3 مرات - لا يرد"
}
```

### توريد النقدية
```http
POST /api/driver/remittance
Authorization: Bearer DRIVER_TOKEN
Content-Type: application/json

{
  "runsheetId": 1,
  "totalAmount": 7500.00,
  "notes": "توريد نقدية قائمة السير RS-20241225-A1B2"
}
```

### عرض المحفظة
```http
GET /api/driver/wallet
Authorization: Bearer DRIVER_TOKEN
```

---

## 👨‍💼 Admin APIs

### إنشاء مستخدم جديد
```http
POST /api/admin/users
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "name": "مندوب توصيل جديد",
  "email": "driver2@delivery.com",
  "password": "driver123",
  "phone": "0509876543",
  "role": "driver"
}
```

### تحديث مستخدم
```http
PUT /api/admin/users/7
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "name": "مندوب توصيل محدث",
  "status": "active"
}
```

### عرض جميع المستخدمين
```http
GET /api/admin/users
Authorization: Bearer ADMIN_TOKEN

# مع فلاتر
GET /api/admin/users?role=driver&status=active
```

### إنشاء متجر
```http
POST /api/admin/stores
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "userId": 8,
  "name": "متجر الأزياء",
  "phone": "0501112233",
  "address": "شارع التحلية، جدة",
  "zoneId": 2,
  "pickupDays": [0, 2, 4]
}
```

### إنشاء خطة اشتراك
```http
POST /api/admin/subscription-plans
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "name": "الباقة الذهبية",
  "monthlyFee": 3000,
  "includedShipments": 1000,
  "freePickups": 30,
  "discountPercentage": 25,
  "features": {
    "prioritySupport": true,
    "dedicatedDriver": true,
    "customReports": true
  }
}
```

### تفعيل اشتراك لمتجر
```http
POST /api/admin/stores/1/subscribe
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "planId": 2,
  "startDate": "2024-12-01",
  "endDate": "2025-11-30"
}
```

### عرض جميع الشحنات
```http
GET /api/admin/shipments
Authorization: Bearer ADMIN_TOKEN

# مع فلاتر
GET /api/admin/shipments?status=delivered&storeId=1
```

### اعتماد تسوية
```http
PUT /api/admin/settlements/1/approve
Authorization: Bearer ADMIN_TOKEN
```

---

## 📊 أمثلة الردود

### رد ناجح
```json
{
  "success": true,
  "message": "تم بنجاح",
  "data": { ... }
}
```

### خطأ في التحقق
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "recipientPhone",
      "message": "رقم هاتف المستلم مطلوب"
    }
  ]
}
```

### خطأ في الصلاحيات
```json
{
  "success": false,
  "message": "ليس لديك صلاحية للوصول إلى هذا المورد"
}
```

### خطأ في المصادقة
```json
{
  "success": false,
  "message": "لم يتم توفير رمز المصادقة"
}
```

---

## 💡 نصائح

1. **احفظ الـ Token**: بعد تسجيل الدخول، احفظ الـ token واستخدمه في جميع الطلبات
2. **استخدم Postman**: استورد ملف `postman_collection.json` لتسهيل الاختبار
3. **تحقق من الأدوار**: كل endpoint يحتاج دور معين
4. **اقرأ الأخطاء**: رسائل الأخطاء واضحة وتساعدك في حل المشاكل
5. **استخدم Filters**: معظم endpoints تدعم فلاتر للبحث

---

## 🔄 دورة حياة شحنة كاملة

```
1. Store: إنشاء شحنة → CREATED
2. Store: طلب تجميع → PICKUP_REQUESTED
3. Picker: قبول المهمة → PICKUP_ASSIGNED
4. Picker: إكمال التجميع → PICKED_UP
5. Warehouse: استلام الشحنة → IN_WAREHOUSE
6. Warehouse: صرف الشحنة → DISPATCHED
7. Dispatcher: إنشاء قائمة سير → OUT_FOR_DELIVERY
8. Driver: تسليم الشحنة → DELIVERED ✅
```
