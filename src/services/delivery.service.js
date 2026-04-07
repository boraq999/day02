const { Shipment, Delivery, Wallet, Transaction } = require('../models');
const { SHIPMENT_STATUS, TRANSACTION_TYPE } = require('../config/constants');
const { sequelize } = require('../config/db');

class DeliveryService {
  async deliverShipment(shipmentId, driverId, deliveryData) {
    const transaction = await sequelize.transaction();

    try {
      const shipment = await Shipment.findByPk(shipmentId);

      if (!shipment) {
        throw new Error('الشحنة غير موجودة');
      }

      if (shipment.driverId !== driverId) {
        throw new Error('هذه الشحنة ليست مخصصة لك');
      }

      // Create delivery record
      await Delivery.create({
        shipmentId,
        driverId,
        deliveredAt: new Date(),
        recipientName: deliveryData.recipientName,
        codCollected: deliveryData.codCollected || shipment.codAmount,
        notes: deliveryData.notes,
        photo: deliveryData.photo
      }, { transaction });

      // Update shipment
      await shipment.update({
        status: SHIPMENT_STATUS.DELIVERED,
        deliveredAt: new Date()
      }, { transaction });

      // Update driver wallet
      const wallet = await Wallet.findOne({
        where: { userId: driverId }
      });

      if (wallet) {
        const balanceBefore = parseFloat(wallet.balance);
        const amount = parseFloat(deliveryData.codCollected || shipment.codAmount);
        const balanceAfter = balanceBefore + amount;

        await wallet.update({
          balance: balanceAfter,
          pendingBalance: parseFloat(wallet.pendingBalance) + amount
        }, { transaction });

        // Create transaction
        await Transaction.create({
          walletId: wallet.id,
          type: TRANSACTION_TYPE.COD_COLLECTED,
          amount,
          balanceBefore,
          balanceAfter,
          shipmentId,
          description: `تحصيل COD للشحنة ${shipment.waybillNumber}`
        }, { transaction });
      }

      await transaction.commit();

      return await Shipment.findByPk(shipmentId, {
        include: [{ model: Delivery, as: 'delivery' }]
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async returnShipment(shipmentId, driverId, returnData) {
    const transaction = await sequelize.transaction();

    try {
      const shipment = await Shipment.findByPk(shipmentId);

      if (!shipment) {
        throw new Error('الشحنة غير موجودة');
      }

      if (shipment.driverId !== driverId) {
        throw new Error('هذه الشحنة ليست مخصصة لك');
      }

      // Create delivery record for failed attempt
      await Delivery.create({
        shipmentId,
        driverId,
        failureReason: returnData.failureReason,
        notes: returnData.notes
      }, { transaction });

      await shipment.update({
        status: SHIPMENT_STATUS.RETURN_REQUESTED
      }, { transaction });

      await transaction.commit();

      return shipment;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getDeliveryHistory(driverId) {
    return await Delivery.findAll({
      where: { driverId },
      include: [{ model: Shipment, as: 'shipment' }],
      order: [['createdAt', 'DESC']]
    });
  }
}

module.exports = new DeliveryService();
