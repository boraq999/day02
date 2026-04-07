const { Exchange, Shipment, Store } = require('../models');
const { EXCHANGE_STATUS, SHIPMENT_TYPE } = require('../config/constants');
const { sequelize } = require('../config/db');

class ExchangeService {
  async requestExchange(storeId, originalShipmentId, reason, notes = null) {
    const transaction = await sequelize.transaction();

    try {
      const originalShipment = await Shipment.findByPk(originalShipmentId);

      if (!originalShipment) {
        throw new Error('الشحنة الأصلية غير موجودة');
      }

      if (originalShipment.storeId !== storeId) {
        throw new Error('هذه الشحنة لا تنتمي لمتجرك');
      }

      const exchange = await Exchange.create({
        originalShipmentId,
        storeId,
        reason,
        notes,
        status: EXCHANGE_STATUS.REQUESTED
      }, { transaction });

      await transaction.commit();

      return exchange;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async approveExchange(exchangeId, adminId) {
    const transaction = await sequelize.transaction();

    try {
      const exchange = await Exchange.findByPk(exchangeId, {
        include: [{ model: Shipment, as: 'originalShipment' }]
      });

      if (!exchange) {
        throw new Error('طلب الاستبدال غير موجود');
      }

      await exchange.update({
        status: EXCHANGE_STATUS.APPROVED,
        approvedBy: adminId,
        approvedAt: new Date()
      }, { transaction });

      await transaction.commit();

      return exchange;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async rejectExchange(exchangeId, adminId, reason) {
    const exchange = await Exchange.findByPk(exchangeId);

    if (!exchange) {
      throw new Error('طلب الاستبدال غير موجود');
    }

    await exchange.update({
      status: EXCHANGE_STATUS.REJECTED,
      approvedBy: adminId,
      notes: reason
    });

    return exchange;
  }

  async getStoreExchanges(storeId, filters = {}) {
    const where = { storeId };

    if (filters.status) where.status = filters.status;

    return await Exchange.findAll({
      where,
      include: [
        { model: Shipment, as: 'originalShipment' },
        { model: Shipment, as: 'newShipment' }
      ],
      order: [['createdAt', 'DESC']]
    });
  }

  async getAllExchanges(filters = {}) {
    const where = {};

    if (filters.status) where.status = filters.status;
    if (filters.storeId) where.storeId = filters.storeId;

    return await Exchange.findAll({
      where,
      include: [
        { model: Store, as: 'store' },
        { model: Shipment, as: 'originalShipment' },
        { model: Shipment, as: 'newShipment' }
      ],
      order: [['createdAt', 'DESC']]
    });
  }
}

module.exports = new ExchangeService();
