# 🚚 نظام توصيل الطلبات B2B

نظام متكامل لإدارة التوصيل والتجميع والتخزين والتحصيل المالي (COD) للمتاجر.

## 📋 المميزات

- **6 أدوار**: Admin, Store, Picker, Warehouse Manager, Dispatcher, Driver
- **19 موديل** مع علاقات كاملة
- **دورة حياة شحنة متكاملة** من الإنشاء حتى التسليم
- **نظام مالي كامل** مع المحافظ والتسويات
- **نظام اشتراكات** للمتاجر
- **إدارة المخزن** مع تحديد المواقع
- **قوائم السير** للسائقين
- **الاستبدالات والتوالف**
- **🎨 واجهة اختبار API احترافية** (HTML + CSS + JS)

## 🛠️ التقنيات المستخدمة

- Node.js + Express.js
- MySQL + Sequelize ORM
- JWT للمصادقة
- bcryptjs لتشفير كلمات المرور
- Multer لرفع الملفات
- express-validator للتحقق من البيانات
- Winston للتسجيل

## 📦 التثبيت

```bash
# تثبيت المكتبات
npm install

# إعداد ملف .env
# قم بتعديل إعدادات قاعدة البيانات

# إنشاء قاعدة البيانات
CREATE DATABASE delivery_db;

# تشغيل الخادم
npm start

# أو للتطوير
npm run dev

# إضافة البيانات التجريبية
npm run seed
```

## 🎨 واجهة اختبار API

النظام يأتي مع **واجهة اختبار API احترافية** مبنية بـ HTML + CSS + JavaScript:

### الوصول للواجهة:
```
http://localhost:5000
```

### المميزات:
- ✅ تسجيل دخول سهل مع أزرار ملء سريع
- ✅ 38 endpoint جاهز للاختبار
- ✅ واجهة عربية احترافية
- ✅ عرض Response مع JSON Pretty Print
- ✅ نسخ cURL Commands
- ✅ تصميم Responsive

### للمزيد:
- راجع `API_TESTER_README.md` - دليل شامل
- راجع `USAGE_GUIDE.md` - دليل مصور

```

## 🔧 الإعدادات (.env)

```
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=delivery_db
DB_USER=root
DB_PASSWORD=

JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

## 📚 API Endpoints

### Auth
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/profile` - الملف الشخصي

### Admin
- `POST /api/admin/users` - إنشاء مستخدم
- `POST /api/admin/stores` - إنشاء متجر
- `POST /api/admin/subscription-plans` - إنشاء خطة اشتراك
- `POST /api/admin/stores/:id/subscribe` - تفعيل اشتراك
- `GET /api/admin/shipments` - عرض جميع الشحنات
- `PUT /api/admin/settlements/:id/approve` - اعتماد تسوية

### Store
- `POST /api/store/shipments` - إنشاء شحنة
- `GET /api/store/shipments` - عرض الشحنات
- `POST /api/store/pickup` - طلب تجميع
- `GET /api/store/wallet` - عرض المحفظة
- `GET /api/store/settlements` - عرض التسويات
- `POST /api/store/exchanges` - طلب استبدال

### Picker
- `GET /api/picker/tasks` - عرض المهام
- `PUT /api/picker/tasks/:id/accept` - قبول مهمة
- `PUT /api/picker/tasks/:id/start` - بدء التجميع
- `PUT /api/picker/tasks/:id/complete` - إكمال التجميع

### Warehouse
- `GET /api/warehouse/inbound` - الشحنات الواردة
- `PUT /api/warehouse/receive/:shipmentId` - استلام شحنة
- `GET /api/warehouse/inventory` - المخزون
- `PUT /api/warehouse/release/:shipmentId` - صرف شحنة

### Dispatcher
- `GET /api/dispatcher/ready` - الشحنات الجاهزة
- `POST /api/dispatcher/assign` - تعيين شحنة لسائق
- `PUT /api/dispatcher/fee/:shipmentId` - تعديل الأجرة
- `POST /api/dispatcher/runsheets` - إنشاء قائمة سير
- `PUT /api/dispatcher/runsheets/:id/close` - إغلاق قائمة سير

### Driver
- `GET /api/driver/runsheet` - قائمة السير اليومية
- `PUT /api/driver/shipments/:id/deliver` - تسليم شحنة
- `PUT /api/driver/shipments/:id/return` - إرجاع شحنة
- `POST /api/driver/remittance` - توريد نقدية
- `GET /api/driver/wallet` - المحفظة

## 🗄️ قاعدة البيانات

النظام يحتوي على 19 جدول:
- users
- stores
- zones
- subscription_plans
- store_subscriptions
- warehouses
- warehouse_slots
- shipments
- shipment_items
- pickups
- runsheets
- deliveries
- exchanges
- damage_claims
- wallets
- transactions
- settlements
- remittances
- notifications

## 🔐 الأدوار والصلاحيات

1. **Admin**: إدارة كاملة للنظام
2. **Store**: إنشاء شحنات وطلب تجميع
3. **Picker**: تجميع الشحنات من المتاجر
4. **Warehouse Manager**: استلام وتخزين وصرف الشحنات
5. **Dispatcher**: توزيع الشحنات على السائقين
6. **Driver**: توصيل الشحنات وتحصيل المبالغ

## 📝 ملاحظات

- المتاجر لا تسجل بنفسها، يتم إضافتها من الأدمن فقط
- جميع الشحنات تمر بالمخزن
- نظام مالي متكامل مع المحافظ والتسويات
- دعم الاشتراكات مع خصومات
- تتبع كامل لدورة حياة الشحنة

## 📚 الوثائق الكاملة

جميع الوثائق التفصيلية موجودة في مجلد `docs/`:

- **[docs/QUICKSTART.md](docs/QUICKSTART.md)** - دليل البدء السريع
- **[docs/API_EXAMPLES.md](docs/API_EXAMPLES.md)** - أمثلة استخدام API
- **[docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)** - هيكل المشروع
- **[docs/SUMMARY.md](docs/SUMMARY.md)** - ملخص شامل
- **[docs/API_TESTER_README.md](docs/API_TESTER_README.md)** - دليل واجهة الاختبار
- **[docs/USAGE_GUIDE.md](docs/USAGE_GUIDE.md)** - دليل مصور

راجع **[docs/README.md](docs/README.md)** للفهرس الكامل.

## 🚀 المراحل القادمة

- [ ] إضافة الإشعارات
- [ ] إضافة التقارير
- [ ] إضافة رفع الصور
- [ ] تحسينات الأداء
- [ ] API Documentation (Swagger)

## 📄 الترخيص

هذا المشروع للاستخدام التعليمي والتجاري.
