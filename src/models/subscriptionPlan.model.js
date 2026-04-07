const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const SubscriptionPlan = sequelize.define('SubscriptionPlan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  monthlyFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  includedShipments: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Number of free shipments per month'
  },
  freePickups: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Number of free scheduled pickups per month'
  },
  discountPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 0,
    comment: 'Discount on delivery fees'
  },
  features: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Additional features as JSON'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'subscription_plans',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['is_active'] }
  ]
});

module.exports = SubscriptionPlan;
