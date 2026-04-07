const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { SETTLEMENT_STATUS } = require('../config/constants');

const Settlement = sequelize.define('Settlement', {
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
  code: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  status: {
    type: DataTypes.ENUM(...Object.values(SETTLEMENT_STATUS)),
    defaultValue: SETTLEMENT_STATUS.PENDING
  },
  periodStart: {
    type: DataTypes.DATE,
    allowNull: false
  },
  periodEnd: {
    type: DataTypes.DATE,
    allowNull: false
  },
  totalCOD: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  totalFees: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  netAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  totalShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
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
  paidAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'settlements',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['store_id'] },
    { fields: ['code'], unique: true },
    { fields: ['status'] },
    { fields: ['period_start'] },
    { fields: ['period_end'] }
  ]
});

module.exports = Settlement;
