const User = require('./user.model');
const Zone = require('./zone.model');
const Store = require('./store.model');
const SubscriptionPlan = require('./subscriptionPlan.model');
const StoreSubscription = require('./storeSubscription.model');
const Warehouse = require('./warehouse.model');
const WarehouseSlot = require('./warehouseSlot.model');
const Shipment = require('./shipment.model');
const ShipmentItem = require('./shipmentItem.model');
const Pickup = require('./pickup.model');
const Runsheet = require('./runsheet.model');
const Delivery = require('./delivery.model');
const Exchange = require('./exchange.model');
const DamageClaim = require('./damageClaim.model');
const Wallet = require('./wallet.model');
const Transaction = require('./transaction.model');
const Settlement = require('./settlement.model');
const Remittance = require('./remittance.model');
const Notification = require('./notification.model');

// User Associations
User.hasOne(Store, { foreignKey: 'userId', as: 'store' });
User.hasOne(Wallet, { foreignKey: 'userId', as: 'wallet' });
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });

// Store Associations
Store.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Store.belongsTo(Zone, { foreignKey: 'zoneId', as: 'zone' });
Store.hasMany(Shipment, { foreignKey: 'storeId', as: 'shipments' });
Store.hasMany(Pickup, { foreignKey: 'storeId', as: 'pickups' });
Store.hasMany(StoreSubscription, { foreignKey: 'storeId', as: 'subscriptions' });
Store.hasMany(Settlement, { foreignKey: 'storeId', as: 'settlements' });
Store.hasMany(Exchange, { foreignKey: 'storeId', as: 'exchanges' });

// Zone Associations
Zone.hasMany(Store, { foreignKey: 'zoneId', as: 'stores' });
Zone.hasMany(Shipment, { foreignKey: 'zoneId', as: 'shipments' });

// Subscription Associations
SubscriptionPlan.hasMany(StoreSubscription, { foreignKey: 'planId', as: 'subscriptions' });
StoreSubscription.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
StoreSubscription.belongsTo(SubscriptionPlan, { foreignKey: 'planId', as: 'plan' });

// Warehouse Associations
Warehouse.hasMany(WarehouseSlot, { foreignKey: 'warehouseId', as: 'slots' });
Warehouse.hasMany(Shipment, { foreignKey: 'warehouseId', as: 'shipments' });

WarehouseSlot.belongsTo(Warehouse, { foreignKey: 'warehouseId', as: 'warehouse' });
WarehouseSlot.hasMany(Shipment, { foreignKey: 'warehouseSlotId', as: 'shipments' });

// Shipment Associations
Shipment.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Shipment.belongsTo(Zone, { foreignKey: 'zoneId', as: 'zone' });
Shipment.belongsTo(User, { foreignKey: 'pickerId', as: 'picker' });
Shipment.belongsTo(User, { foreignKey: 'driverId', as: 'driver' });
Shipment.belongsTo(Warehouse, { foreignKey: 'warehouseId', as: 'warehouse' });
Shipment.belongsTo(WarehouseSlot, { foreignKey: 'warehouseSlotId', as: 'warehouseSlot' });
Shipment.belongsTo(Runsheet, { foreignKey: 'runsheetId', as: 'runsheet' });
Shipment.hasMany(ShipmentItem, { foreignKey: 'shipmentId', as: 'items', onDelete: 'CASCADE' });
Shipment.hasMany(Transaction, { foreignKey: 'shipmentId', as: 'transactions' });
Shipment.hasOne(Delivery, { foreignKey: 'shipmentId', as: 'delivery' });
Shipment.hasOne(DamageClaim, { foreignKey: 'shipmentId', as: 'damageClaim' });

// ShipmentItem Associations
ShipmentItem.belongsTo(Shipment, { foreignKey: 'shipmentId', as: 'shipment' });

// Pickup Associations
Pickup.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Pickup.belongsTo(User, { foreignKey: 'pickerId', as: 'picker' });

// Runsheet Associations
Runsheet.belongsTo(User, { foreignKey: 'driverId', as: 'driver' });
Runsheet.belongsTo(User, { foreignKey: 'dispatcherId', as: 'dispatcher' });
Runsheet.hasMany(Shipment, { foreignKey: 'runsheetId', as: 'shipments' });
Runsheet.hasMany(Remittance, { foreignKey: 'runsheetId', as: 'remittances' });

// Delivery Associations
Delivery.belongsTo(Shipment, { foreignKey: 'shipmentId', as: 'shipment' });
Delivery.belongsTo(User, { foreignKey: 'driverId', as: 'driver' });

// Exchange Associations
Exchange.belongsTo(Shipment, { foreignKey: 'originalShipmentId', as: 'originalShipment' });
Exchange.belongsTo(Shipment, { foreignKey: 'newShipmentId', as: 'newShipment' });
Exchange.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Exchange.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });

// DamageClaim Associations
DamageClaim.belongsTo(Shipment, { foreignKey: 'shipmentId', as: 'shipment' });
DamageClaim.belongsTo(User, { foreignKey: 'reportedBy', as: 'reporter' });
DamageClaim.belongsTo(User, { foreignKey: 'reviewedBy', as: 'reviewer' });

// Wallet Associations
Wallet.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Wallet.hasMany(Transaction, { foreignKey: 'walletId', as: 'transactions' });

// Transaction Associations
Transaction.belongsTo(Wallet, { foreignKey: 'walletId', as: 'wallet' });
Transaction.belongsTo(Shipment, { foreignKey: 'shipmentId', as: 'shipment' });
Transaction.belongsTo(Settlement, { foreignKey: 'settlementId', as: 'settlement' });
Transaction.belongsTo(Remittance, { foreignKey: 'remittanceId', as: 'remittance' });

// Settlement Associations
Settlement.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Settlement.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
Settlement.hasMany(Transaction, { foreignKey: 'settlementId', as: 'transactions' });

// Remittance Associations
Remittance.belongsTo(User, { foreignKey: 'driverId', as: 'driver' });
Remittance.belongsTo(User, { foreignKey: 'receivedBy', as: 'receiver' });
Remittance.belongsTo(Runsheet, { foreignKey: 'runsheetId', as: 'runsheet' });
Remittance.hasMany(Transaction, { foreignKey: 'remittanceId', as: 'transactions' });

// Notification Associations
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  User,
  Zone,
  Store,
  SubscriptionPlan,
  StoreSubscription,
  Warehouse,
  WarehouseSlot,
  Shipment,
  ShipmentItem,
  Pickup,
  Runsheet,
  Delivery,
  Exchange,
  DamageClaim,
  Wallet,
  Transaction,
  Settlement,
  Remittance,
  Notification
};
