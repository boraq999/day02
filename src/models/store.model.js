const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { STORE_STATUS } = require('../config/constants');

const Store = sequelize.define('Store', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  address: {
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
  pickupDays: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Array of day numbers [1,3] for Monday and Wednesday'
  },
  status: {
    type: DataTypes.ENUM(...Object.values(STORE_STATUS)),
    defaultValue: STORE_STATUS.ACTIVE
  }
}, {
  tableName: 'stores',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['user_id'] },
    { fields: ['zone_id'] },
    { fields: ['status'] }
  ]
});

module.exports = Store;
