const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { TRANSACTION_TYPE } = require('../config/constants');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  walletId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'wallets',
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM(...Object.values(TRANSACTION_TYPE)),
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  balanceBefore: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  balanceAfter: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  shipmentId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'shipments',
      key: 'id'
    }
  },
  settlementId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'settlements',
      key: 'id'
    }
  },
  remittanceId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'remittances',
      key: 'id'
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  metadata: {
    type: DataTypes.JSON,
    allowNull: true
  }
}, {
  tableName: 'transactions',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['wallet_id'] },
    { fields: ['type'] },
    { fields: ['shipment_id'] },
    { fields: ['settlement_id'] },
    { fields: ['remittance_id'] },
    { fields: ['created_at'] }
  ]
});

module.exports = Transaction;
