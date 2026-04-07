const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { DAMAGE_CLAIM_STATUS, DAMAGE_TYPE } = require('../config/constants');

const DamageClaim = sequelize.define('DamageClaim', {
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
    }
  },
  reportedBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  damageType: {
    type: DataTypes.ENUM(...Object.values(DAMAGE_TYPE)),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(...Object.values(DAMAGE_CLAIM_STATUS)),
    defaultValue: DAMAGE_CLAIM_STATUS.REPORTED
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  photos: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Array of photo paths'
  },
  estimatedValue: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  compensationAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  reviewedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  reviewNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reviewedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'damage_claims',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['shipment_id'] },
    { fields: ['reported_by'] },
    { fields: ['status'] },
    { fields: ['damage_type'] }
  ]
});

module.exports = DamageClaim;
