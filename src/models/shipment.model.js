const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { SHIPMENT_STATUS, SHIPMENT_TYPE } = require('../config/constants');

const Shipment = sequelize.define('Shipment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  waybillNumber: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  storeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'stores',
      key: 'id'
    }
  },
  pickerId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  driverId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  warehouseId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'warehouses',
      key: 'id'
    }
  },
  warehouseSlotId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'warehouse_slots',
      key: 'id'
    }
  },
  runsheetId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'runsheets',
      key: 'id'
    }
  },
  recipientName: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  recipientPhone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  recipientAddress: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  zoneId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'zones',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM(...Object.values(SHIPMENT_STATUS)),
    defaultValue: SHIPMENT_STATUS.CREATED
  },
  type: {
    type: DataTypes.ENUM(...Object.values(SHIPMENT_TYPE)),
    defaultValue: SHIPMENT_TYPE.NORMAL
  },
  codAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  deliveryFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  urgentFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  isFragile: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  pickedUpAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  warehouseReceivedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  dispatchedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  deliveredAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'shipments',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['waybill_number'], unique: true },
    { fields: ['store_id'] },
    { fields: ['picker_id'] },
    { fields: ['driver_id'] },
    { fields: ['warehouse_id'] },
    { fields: ['runsheet_id'] },
    { fields: ['zone_id'] },
    { fields: ['status'] },
    { fields: ['type'] },
    { fields: ['created_at'] }
  ]
});

module.exports = Shipment;
