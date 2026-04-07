const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { EXCHANGE_STATUS } = require('../config/constants');

const Exchange = sequelize.define('Exchange', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  originalShipmentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'shipments',
      key: 'id'
    }
  },
  newShipmentId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'shipments',
      key: 'id'
    }
  },
  storeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'stores',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM(...Object.values(EXCHANGE_STATUS)),
    defaultValue: EXCHANGE_STATUS.REQUESTED
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approvedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'exchanges',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['original_shipment_id'] },
    { fields: ['new_shipment_id'] },
    { fields: ['store_id'] },
    { fields: ['status'] }
  ]
});

module.exports = Exchange;
