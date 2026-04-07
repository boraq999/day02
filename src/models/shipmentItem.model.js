const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ShipmentItem = sequelize.define('ShipmentItem', {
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
    },
    onDelete: 'CASCADE'
  },
  itemName: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'shipment_items',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['shipment_id'] }
  ]
});

module.exports = ShipmentItem;
