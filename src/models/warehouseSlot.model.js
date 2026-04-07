const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const WarehouseSlot = sequelize.define('WarehouseSlot', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  warehouseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'warehouses',
      key: 'id'
    }
  },
  aisle: {
    type: DataTypes.STRING(10),
    allowNull: false,
    comment: 'Aisle number/code (ممر)'
  },
  shelf: {
    type: DataTypes.STRING(10),
    allowNull: false,
    comment: 'Shelf number/code (رف)'
  },
  isOccupied: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'warehouse_slots',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['warehouse_id'] },
    { fields: ['is_occupied'] },
    { fields: ['warehouse_id', 'aisle', 'shelf'], unique: true }
  ]
});

module.exports = WarehouseSlot;
