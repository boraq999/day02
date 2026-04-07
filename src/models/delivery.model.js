const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Delivery = sequelize.define('Delivery', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  shipmentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'shipments',
      key: 'id'
    }
  },
  driverId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  attemptNumber: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  deliveredAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  recipientName: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  signature: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: 'Path to signature image'
  },
  photo: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: 'Path to delivery proof photo'
  },
  codCollected: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  failureReason: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'deliveries',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['shipment_id'] },
    { fields: ['driver_id'] },
    { fields: ['delivered_at'] }
  ]
});

module.exports = Delivery;
