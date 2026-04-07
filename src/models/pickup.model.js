const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { PICKUP_STATUS, PICKUP_TYPE } = require('../config/constants');

const Pickup = sequelize.define('Pickup', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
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
  type: {
    type: DataTypes.ENUM(...Object.values(PICKUP_TYPE)),
    defaultValue: PICKUP_TYPE.SCHEDULED
  },
  status: {
    type: DataTypes.ENUM(...Object.values(PICKUP_STATUS)),
    defaultValue: PICKUP_STATUS.PENDING
  },
  scheduledDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  pickupAddress: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  estimatedShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  actualShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  urgentFee: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  assignedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'pickups',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['store_id'] },
    { fields: ['picker_id'] },
    { fields: ['status'] },
    { fields: ['type'] },
    { fields: ['scheduled_date'] }
  ]
});

module.exports = Pickup;
