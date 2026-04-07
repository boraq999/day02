const { Shipment, ShipmentItem, Store, Zone, StoreSubscription, Wallet, Transaction } = require('../models');
const { generateWaybillNumber } = require('../utils/generateWaybill');
const { calculateDeliveryFee } = require('../utils/feeCalculator');
const { SHIPMENT_STATUS, SHIPMENT_TYPE } = require('../config/constants');
const { sequelize } = require('../config/db');

class ShipmentService {
  async createShipment(storeId, shipmentData) {
    const transaction = await sequelize.transaction();

    try {
      const store = await Store.findByPk(storeId, {
        include: [{ model: Zone, as: 'zone' }]
      });

      if (!store) {
        throw new Error('المتجر غير موجود');
      }

      const zone = await Zone.findByPk(shipmentData.zoneId);
      if (!zone) {
        throw new Error('المنطقة غير موجودة');
      }

      // Check active subscription
      const subscription = await StoreSubscription.findOne({
        where: {
          storeId,
          status: 'active'
        }
      });

      const deliveryFee = calculateDeliveryFee(zone, shipmentData.isFragile, subscription);
      const waybillNumber = generateWaybillNumber();

      const shipment = await Shipment.create({
        waybillNumber,
        storeId,
        ...shipmentData,
        deliveryFee,
        status: SHIPMENT_STATUS.CREATED
      }, { transaction });

      // Create shipment items
      if (shipmentData.items && shipmentData.items.length > 0) {
        const items = shipmentData.items.map(item => ({
          shipmentId: shipment.id,
          ...item
        }));
        await ShipmentItem.bulkCreate(items, { transaction });
      }

      await transaction.commit();

      return await Shipment.findByPk(shipment.id, {
        include: [
          { model: ShipmentItem, as: 'items' },
          { model: Zone, as: 'zone' }
        ]
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getStoreShipments(storeId, filters = {}) {
    const where = { storeId };
    
    if (filters.status) where.status = filters.status;
    if (filters.type) where.type = filters.type;

    return await Shipment.findAll({
      where,
      include: [
        { model: ShipmentItem, as: 'items' },
        { model: Zone, as: 'zone' }
      ],
      order: [['createdAt', 'DESC']]
    });
  }

  async getShipmentByWaybill(waybillNumber) {
    const shipment = await Shipment.findOne({
      where: { waybillNumber },
      include: [
        { model: ShipmentItem, as: 'items' },
        { model: Store, as: 'store' },
        { model: Zone, as: 'zone' }
      ]
    });

    if (!shipment) {
      throw new Error('الشحنة غير موجودة');
    }

    return shipment;
  }
}

module.exports = new ShipmentService();
