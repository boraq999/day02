const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { SUBSCRIPTION_STATUS } = require('../config/constants');

const StoreSubscription = sequelize.define('StoreSubscription', {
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
  planId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'subscription_plans',
      key: 'id'
    }
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(...Object.values(SUBSCRIPTION_STATUS)),
    defaultValue: SUBSCRIPTION_STATUS.ACTIVE
  },
  shipmentsUsed: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  pickupsUsed: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'store_subscriptions',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['store_id'] },
    { fields: ['plan_id'] },
    { fields: ['status'] },
    { fields: ['end_date'] }
  ]
});

module.exports = StoreSubscription;
