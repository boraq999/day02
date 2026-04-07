const { sequelize } = require('./src/config/db');
const {
  User,
  Zone,
  Store,
  SubscriptionPlan,
  Warehouse,
  WarehouseSlot,
  Wallet
} = require('./src/models');
const { ROLES } = require('./src/config/roles');

const seedDatabase = async () => {
  try {
    console.log('🌱 بدء إضافة البيانات التجريبية...');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('✅ تم مزامنة قاعدة البيانات');

    // Create Zones
    const zones = await Zone.bulkCreate([
      { name: 'المنطقة الشمالية', code: 'NORTH', baseDeliveryFee: 20 },
      { name: 'المنطقة الجنوبية', code: 'SOUTH', baseDeliveryFee: 25 },
      { name: 'المنطقة الشرقية', code: 'EAST', baseDeliveryFee: 30 },
      { name: 'المنطقة الغربية', code: 'WEST', baseDeliveryFee: 22 }
    ]);
    console.log('✅ تم إضافة المناطق');

    // Create Admin
    const admin = await User.create({
      name: 'المدير العام',
      email: 'admin@delivery.com',
      password: 'admin123',
      phone: '0500000001',
      role: ROLES.ADMIN
    });
    await Wallet.create({ userId: admin.id });
    console.log('✅ تم إضافة المدير');

    // Create Store User
    const storeUser = await User.create({
      name: 'متجر الإلكترونيات',
      email: 'store@example.com',
      password: 'store123',
      phone: '0500000002',
      role: ROLES.STORE
    });
    await Wallet.create({ userId: storeUser.id });

    // Create Store
    const store = await Store.create({
      userId: storeUser.id,
      name: 'متجر الإلكترونيات',
      phone: '0500000002',
      address: 'شارع الملك فهد، الرياض',
      zoneId: zones[0].id,
      pickupDays: [1, 3] // Monday and Wednesday
    });
    console.log('✅ تم إضافة المتجر');

    // Create Picker
    const picker = await User.create({
      name: 'مندوب التجميع',
      email: 'picker@delivery.com',
      password: 'picker123',
      phone: '0500000003',
      role: ROLES.PICKER
    });
    await Wallet.create({ userId: picker.id });
    console.log('✅ تم إضافة مندوب التجميع');

    // Create Warehouse Manager
    const warehouseManager = await User.create({
      name: 'أمين المخزن',
      email: 'warehouse@delivery.com',
      password: 'warehouse123',
      phone: '0500000004',
      role: ROLES.WAREHOUSE_MANAGER
    });
    await Wallet.create({ userId: warehouseManager.id });
    console.log('✅ تم إضافة أمين المخزن');

    // Create Dispatcher
    const dispatcher = await User.create({
      name: 'مدير التوصيل',
      email: 'dispatcher@delivery.com',
      password: 'dispatcher123',
      phone: '0500000005',
      role: ROLES.DISPATCHER
    });
    await Wallet.create({ userId: dispatcher.id });
    console.log('✅ تم إضافة مدير التوصيل');

    // Create Driver
    const driver = await User.create({
      name: 'مندوب التوصيل',
      email: 'driver@delivery.com',
      password: 'driver123',
      phone: '0500000006',
      role: ROLES.DRIVER
    });
    await Wallet.create({ userId: driver.id });
    console.log('✅ تم إضافة مندوب التوصيل');

    // Create Warehouse
    const warehouse = await Warehouse.create({
      name: 'المخزن الرئيسي',
      code: 'WH001',
      address: 'المنطقة الصناعية، الرياض',
      phone: '0500000100',
      capacity: 1000
    });
    console.log('✅ تم إضافة المخزن');

    // Create Warehouse Slots
    const slots = [];
    for (let aisle = 1; aisle <= 5; aisle++) {
      for (let shelf = 1; shelf <= 10; shelf++) {
        slots.push({
          warehouseId: warehouse.id,
          aisle: `A${aisle}`,
          shelf: `S${shelf}`
        });
      }
    }
    await WarehouseSlot.bulkCreate(slots);
    console.log('✅ تم إضافة مواقع التخزين');

    // Create Subscription Plans
    await SubscriptionPlan.bulkCreate([
      {
        name: 'الباقة الأساسية',
        monthlyFee: 500,
        includedShipments: 100,
        freePickups: 8,
        discountPercentage: 10
      },
      {
        name: 'الباقة المتقدمة',
        monthlyFee: 1000,
        includedShipments: 250,
        freePickups: 12,
        discountPercentage: 15
      },
      {
        name: 'الباقة الاحترافية',
        monthlyFee: 2000,
        includedShipments: 500,
        freePickups: 20,
        discountPercentage: 20
      }
    ]);
    console.log('✅ تم إضافة خطط الاشتراك');

    console.log('\n🎉 تم إضافة جميع البيانات التجريبية بنجاح!\n');
    console.log('📧 بيانات تسجيل الدخول:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin:      admin@delivery.com / admin123');
    console.log('Store:      store@example.com / store123');
    console.log('Picker:     picker@delivery.com / picker123');
    console.log('Warehouse:  warehouse@delivery.com / warehouse123');
    console.log('Dispatcher: dispatcher@delivery.com / dispatcher123');
    console.log('Driver:     driver@delivery.com / driver123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ خطأ في إضافة البيانات:', error);
    process.exit(1);
  }
};

seedDatabase();
