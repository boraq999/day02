const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { RUNSHEET_STATUS } = require('../config/constants');

const Runsheet = sequelize.define('Runsheet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  code: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  driverId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  dispatcherId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM(...Object.values(RUNSHEET_STATUS)),
    defaultValue: RUNSHEET_STATUS.OPEN
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  totalShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  deliveredShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  returnedShipments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalCOD: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  collectedCOD: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  closedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'runsheets',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['code'], unique: true },
    { fields: ['driver_id'] },
    { fields: ['dispatcher_id'] },
    { fields: ['status'] },
    { fields: ['date'] }
  ]
});

module.exports = Runsheet;
