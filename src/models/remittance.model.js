const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Remittance = sequelize.define('Remittance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  driverId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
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
  code: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  receivedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  receivedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'remittances',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['driver_id'] },
    { fields: ['runsheet_id'] },
    { fields: ['code'], unique: true },
    { fields: ['received_at'] }
  ]
});

module.exports = Remittance;
