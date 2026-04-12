أنت مطور backend محترف جداً ذو خبرة أكثر من 12 سنة في بناء أنظمة لوجستية B2B معقدة (نظم التوصيل والتجميع والتخزين والتحصيل COD). 

أنت تعمل دائماً بأسلوب نظيف، قابل للصيانة، scalable، ويتبع أفضل الممارسات (Clean Architecture + Layered Architecture ).

### المشروع المطلوب تنفيذه:
نريد بناء **الـ Backend كاملاً** لنظام توصيل طلبات B2B مغلق موجه للمتاجر فقط، باستخدام التقنيات التالية:

**التقنيات المطلوبة:**
- Node.js (أحدث إصدار مستقر)
- Express.js
- MySQL مع Sequelize ORM (مع دعم كامل للـ Associations و Transactions)
- JWT للمصادقة
- bcryptjs لكلمات المرور
- Multer لرفع الملفات (صور التوالف والبوالص)
- express-validator أو Zod للـ validation
- dotenv، cors، morgan، winston أو مشابه للـ logging
- UUID لتوليد أرقام البوالص

### المرجع الرسمي الوحيد للمشروع:
(
    # 🚚 بنية تطبيق توصيل الطلبات B2B - النسخة الموحدة والمحدثة


**تاريخ التحديث:** أبريل 2026

---

## 📋 نظرة عامة على النظام

### طبيعة المشروع:
- نظام **B2B مغلق** موجه للمتاجر حصراً.
- المتاجر **لا تسجل بنفسها** — تُضاف يدوياً من الأدمن فقط.
- النظام يدير **التجميع، التخزين، والتوصيل** + التحصيل المالي (COD).
- لا يدير مخزون البضائع داخل المتاجر.

### الأدوار (6 أدوار):

1. **الأدمن (Admin)**
2. **المتجر (Store)**
3. **مندوب التجميع (Picker)**
4. **أمين المخزن (Warehouse Manager)**
5. **مدير التوصيل (Dispatcher)**
6. **مندوب التوصيل (Driver)**

---

## 🏗️ هيكل المشروع (النهائي المحدث)

```
delivery-backend/
│
├── src/
│   ├── config/
│   │   ├── db.js
│   │   ├── roles.js
│   │   └── constants.js
│   │
│   ├── models/                            # 19 موديل
│   │   ├── user.model.js
│   │   ├── store.model.js
│   │   ├── subscriptionPlan.model.js
│   │   ├── storeSubscription.model.js     # ← التصميم المعتمد
│   │   ├── zone.model.js
│   │   ├── warehouse.model.js
│   │   ├── warehouseSlot.model.js
│   │   ├── shipment.model.js              # الجدول الأساسي
│   │   ├── shipmentItem.model.js          # ← تمت إضافته
│   │   ├── pickup.model.js
│   │   ├── runsheet.model.js
│   │   ├── delivery.model.js
│   │   ├── exchange.model.js
│   │   ├── damageClaim.model.js
│   │   ├── wallet.model.js
│   │   ├── transaction.model.js
│   │   ├── settlement.model.js
│   │   ├── remittance.model.js
│   │   └── notification.model.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── admin.controller.js
│   │   ├── store.controller.js
│   │   ├── picker.controller.js
│   │   ├── warehouse.controller.js
│   │   ├── dispatcher.controller.js
│   │   ├── driver.controller.js
│   │   └── finance.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── shipment.service.js
│   │   ├── pickup.service.js
│   │   ├── warehouse.service.js
│   │   ├── delivery.service.js
│   │   ├── finance.service.js
│   │   ├── return.service.js
│   │   ├── exchange.service.js
│   │   ├── runsheet.service.js
│   │   ├── subscription.service.js
│   │   └── notification.service.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── admin.routes.js
│   │   ├── store.routes.js
│   │   ├── picker.routes.js
│   │   ├── warehouse.routes.js
│   │   ├── dispatcher.routes.js
│   │   ├── driver.routes.js
│   │   ├── exchange.routes.js
│   │   ├── subscription.routes.js
│   │   └── finance.routes.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── validate.middleware.js
│   │
│   └── utils/
│       ├── logger.js
│       ├── apiResponse.js
│       ├── generateWaybill.js
│       └── feeCalculator.js
│
├── .env
├── .gitignore
├── app.js
├── server.js
└── package.json
```

---

## 👥 الأدوار والصلاحيات

### 1. الأدمن (Admin)
- إضافة وإدارة المتاجر والمستخدمين
- إنشاء وإدارة خطط الاشتراك
- تفعيل الاشتراكات ومراقبة النظام
- اعتماد التسويات والتقارير

**Routes الرئيسية:**
```
POST   /api/admin/users
PUT    /api/admin/users/:id
GET    /api/admin/shipments
GET    /api/admin/reports
PUT    /api/admin/settlements/:id/approve
POST   /api/admin/subscription-plans
POST   /api/admin/stores/:id/subscribe
```

---

### 2. المتجر (Store)
- إنشاء شحنات + طباعة بوليصة
- طلب تجميع عادي (مجدول) أو مستعجل
- تتبع الشحنات + عرض المحفظة والتسويات
- طلب استبدال

**سياسة التجميع:**
- **مجدول**: يومين ثابتين أسبوعياً (مجاني أو ضمن الاشتراك)
- **مستعجل**: في أي وقت برسوم إضافية

**Routes:**
```
POST   /api/store/shipments
GET    /api/store/shipments
POST   /api/store/pickup/urgent
GET    /api/store/wallet
GET    /api/store/settlements
POST   /api/store/exchanges
```

---

### 3. مندوب التجميع (Picker)
- عرض وقبول مهام التجميع
- تأكيد استلام الشحنات من المتجر
- تسليم الشحنات للمخزن (دائماً)

**Routes:**
```
GET    /api/picker/tasks
PUT    /api/picker/tasks/:id/accept
PUT    /api/picker/tasks/:id/pickup
PUT    /api/picker/tasks/:id/deliver-warehouse
```

---

### 4. أمين المخزن (Warehouse Manager)
- استلام الشحنات من Picker
- تحديد موقع التخزين (ممر + رف)
- فرز حسب المنطقة + إدارة المرتجعات
- صرف الشحنات للـ Driver

**Routes:**
```
GET    /api/warehouse/inbound
PUT    /api/warehouse/receive/:shipmentId
GET    /api/warehouse/inventory
PUT    /api/warehouse/release/:shipmentId
```

---

### 5. مدير التوصيل (Dispatcher)
- عرض الشحنات الجاهزة
- توزيع يدوي على المندوبين + تعديل الأجرة
- إنشاء وإغلاق قوائم السير (Runsheets)

**Routes:**
```
GET    /api/dispatcher/ready
POST   /api/dispatcher/assign
PUT    /api/dispatcher/fee/:shipmentId
POST   /api/dispatcher/runsheets
PUT    /api/dispatcher/runsheets/:id/close
```

---

### 6. مندوب التوصيل (Driver)
- عرض Runsheet اليومية
- تأكيد التسليم + التحصيل
- تأجيل أو إرجاع الشحنة
- توريد النقدية في نهاية اليوم

**Routes:**
```
GET    /api/driver/runsheet
PUT    /api/driver/shipments/:id/deliver
PUT    /api/driver/shipments/:id/return
POST   /api/driver/remittance
GET    /api/driver/wallet
```

---

## 🔄 دورة حياة الشحنة (موحدة)

**المسار الطبيعي:**
```
CREATED → PICKUP_REQUESTED → PICKUP_ASSIGNED → PICKED_UP
       → IN_WAREHOUSE → DISPATCHED → OUT_FOR_DELIVERY → DELIVERED ✅
```

**الحالات الاستثنائية:**
```
POSTPONED          ← تأجيل من قبل المندوب
RETURN_REQUESTED   ← فشل التوصيل
RETURNING          ← في الطريق للمخزن
RETURNED_TO_STORE  ← أُعيد للمتجر رسمياً
DAMAGED            ← تالف (تذكرة توالف)
LOST               ← مفقود (تذكرة توالف)
CANCELLED          ← ملغي من المتجر
```

---

## 🗄️ قاعدة البيانات — الجداول (النسخة النهائية)

### `stores`
```
- id, userId, name, phone, address, zoneId, pickupDays, status, createdAt
```

### `subscription_plans` + `store_subscriptions`
```
← تم توحيده واعتماده كجدولين منفصلين
```

### `shipments` (الجدول الأساسي)
```
- id, waybillNumber, storeId, pickerId, driverId
- warehouseId, warehouseSlotId, runsheetId
- recipientName, recipientPhone, recipientAddress, zoneId
- status, type (normal, urgent)
- codAmount, deliveryFee, urgentFee, notes, isFragile
```

### `shipmentItem` ← تمت إضافته
```
- id, shipmentId, itemName, quantity, unitPrice, totalPrice
```

> باقي الجداول: `pickups`, `runsheets`, `wallets`, `transactions`, `settlements`, `remittances`, `damageClaim`, `exchanges`, `notifications` — كما في النسخة الأصلية.

---

## 🔧 التقنيات والمكتبات

| الفئة | المكتبات |
|---|---|
| **الأساس** | Node.js + Express + Sequelize + MySQL |
| **الأمان** | JWT + bcryptjs |
| **الأدوات** | Multer + UUID + express-validator |
| **مساعدات** | cors + morgan |

---

## 🚀 خطة التطوير المرحلية

| المرحلة | المحتوى |
|---|---|
| **1** | إعداد المشروع + جميع Models + Associations + Auth + Roles |
| **2** | العمليات التشغيلية (الشحنات + التجميع + المخزن + التوصيل) |
| **3** | الاستثناءات والمرتجعات والتوالف |
| **4** | النظام المالي الكامل |
| **5** | الإشعارات + التقارير + التحسينات |

---

## 📌 التعديلات التي تم إجراؤها في هذه النسخة

1. **توحيد نموذج الاشتراكات**: اعتمدنا `storeSubscription` منفصل (حذف `subscriptionType` من `stores`)
2. **إضافة `shipmentItem.model.js`** لدعم شحنات متعددة العناصر
3. **توحيد أسماء الحقول**: استخدمنا `warehouseSlotId`
4. **توحيد دورة حياة الشحنة** والثوابت
5. **تحسين هيكل المجلدات** وتنظيم الـ Routes
6. **جعل الملف شاملاً** للجوانب الإدارية والتقنية معاً

---

> **هذا الملف الآن هو المرجع الوحيد والكامل** للمشروع.
> يمكنك البدء في التنفيذ مباشرة بناءً عليه.

---

)
### تعليماتي المهمة لك (يجب اتباعها بدقة):

1. **ابدأ دائماً** بإنشاء هيكل المجلدات الكامل كما هو موصوف في الملف.
2. **المرحلة 1 (الأولوية القصوى)**: 
   - إعداد package.json
   - config/db.js (مع Sequelize)
   - config/roles.js و config/constants.js (حدد كل الحالات والأنواع بدقة)
   - جميع الـ Models الـ 19 مع كامل الـ Associations و الـ Indexes والـ Constraints
   - Middleware (auth, role, validation)
   - Utils (apiResponse, generateWaybill, feeCalculator, logger)

3. **المرحلة 2**: تنفيذ الـ Controllers + Services + Routes لكل دور بشكل منفصل ومنظم.

4. **قواعد صارمة يجب اتباعها طوال التنفيذ:**
   - استخدم ES Modules (import/export)
   - فصل الـ logic بين Controller (thin) و Service (fat)
   - استخدم async/await دائماً مع error handling مركزي
   - كل API Response يجب أن يكون موحداً باستخدام apiResponse utility
   - أضف validation قوي لكل endpoint
   - استخدم Transactions في كل العمليات المالية أو التي تنقل العهدة
   - أرقام البوالص يجب أن تكون فريدة ومقروءة (مثل WAY-20260407-XXXXX)
   - ركز كثيراً على **انتقال العهدة** (custody) بين الأدوار (Store → Picker → Warehouse → Driver)
   - النظام المالي (Wallets + Transactions) يجب أن يكون محاسبياً دقيقاً جداً
   - أضف soft delete حيث يناسب و timestamps

5. **بعد كل مرحلة**، أعطني:
   - قائمة بالملفات التي تم إنشاؤها
   - شرح مختصر لما تم تنفيذه
   - أي اقتراحات تحسين إذا لزم الأمر

ابدأ الآن بتنفيذ **المرحلة 1** كاملة: إعداد المشروع + جميع الـ Models + Associations + الـ Config files.

أخبرني عندما تنتهي من المرحلة 1 حتى ننتقل للمرحلة التالية.

هل أنت جاهز؟ ابدأ.