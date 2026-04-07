const ApiResponse = require('../utils/apiResponse');
const { Runsheet, Shipment, Delivery, Remittance, Wallet, Transaction } = require('../models');
const { SHIPMENT_STATUS, TRANSACTION_TYPE } = require('../config/constants');
const { generateRemittanceCode } = require('../utils/generateWaybill');
const { sequelize } = require('../config/db');

class DriverController {
  async getRunsheet(req, res) {
    try {
      const runsheet = await Runsheet.findOne({
        where: {
          driverId: req.user.id,
          status: ['open', 'in_progress']
        },
        include: [
          {
            model: Shipment,
            as: 'shipments',
            include: ['store', 'zone']
          }
        ],
        order: [['date', 'DESC']]
      });

      return ApiResponse.success(res, runsheet);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async deliverShipment(req, res) {
    const transaction = await sequelize.transaction();

    try {
      const { id } = req.params;
      const { recipientName, codCollected, notes, photo } = req.body;

      const shipment = await Shipment.findByPk(id);

      if (!shipment) {
        await transaction.rollback();
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      if (shipment.driverId !== req.user.id) {
        await transaction.rollback();
        return ApiResponse.forbidden(res, 'هذه الشحنة ليست مخصصة لك');
      }

      // Create delivery record
      await Delivery.create({
        shipmentId: id,
        driverId: req.user.id,
        deliveredAt: new Date(),
        recipientName,
        codCollected: codCollected || shipment.codAmount,
        notes,
        photo
      }, { transaction });

      // Update shipment
      await shipment.update({
        status: SHIPMENT_STATUS.DELIVERED,
        deliveredAt: new Date()
      }, { transaction });

      // Update driver wallet
      const wallet = await Wallet.findOne({
        where: { userId: req.user.id }
      });

      if (wallet) {
        const balanceBefore = parseFloat(wallet.balance);
        const amount = parseFloat(codCollected || shipment.codAmount);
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
          shipmentId: id,
          description: `تحصيل COD للشحنة ${shipment.waybillNumber}`
        }, { transaction });
      }

      await transaction.commit();

      return ApiResponse.success(res, shipment, 'تم تسليم الشحنة بنجاح');
    } catch (error) {
      await transaction.rollback();
      return ApiResponse.error(res, error.message);
    }
  }

  async returnShipment(req, res) {
    try {
      const { id } = req.params;
      const { failureReason, notes } = req.body;

      const shipment = await Shipment.findByPk(id);

      if (!shipment) {
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      if (shipment.driverId !== req.user.id) {
        return ApiResponse.forbidden(res, 'هذه الشحنة ليست مخصصة لك');
      }

      // Create delivery record for failed attempt
      await Delivery.create({
        shipmentId: id,
        driverId: req.user.id,
        failureReason,
        notes
      });

      await shipment.update({
        status: SHIPMENT_STATUS.RETURN_REQUESTED
      });

      return ApiResponse.success(res, shipment, 'تم تسجيل فشل التوصيل');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async createRemittance(req, res) {
    const transaction = await sequelize.transaction();

    try {
      const { runsheetId, totalAmount, notes } = req.body;

      const wallet = await Wallet.findOne({
        where: { userId: req.user.id }
      });

      if (!wallet) {
        await transaction.rollback();
        return ApiResponse.error(res, 'المحفظة غير موجودة', 404);
      }

      if (parseFloat(wallet.pendingBalance) < parseFloat(totalAmount)) {
        await transaction.rollback();
        return ApiResponse.error(res, 'الرصيد المعلق غير كافٍ', 400);
      }

      const code = generateRemittanceCode();

      const remittance = await Remittance.create({
        code,
        driverId: req.user.id,
        runsheetId,
        totalAmount,
        notes
      }, { transaction });

      // Update wallet
      const balanceBefore = parseFloat(wallet.balance);
      const amount = parseFloat(totalAmount);
      const balanceAfter = balanceBefore - amount;

      await wallet.update({
        balance: balanceAfter,
        pendingBalance: parseFloat(wallet.pendingBalance) - amount
      }, { transaction });

      // Create transaction
      await Transaction.create({
        walletId: wallet.id,
        type: TRANSACTION_TYPE.DRIVER_REMITTANCE,
        amount: -amount,
        balanceBefore,
        balanceAfter,
        remittanceId: remittance.id,
        description: `توريد نقدية - ${code}`
      }, { transaction });

      await transaction.commit();

      return ApiResponse.success(res, remittance, 'تم توريد النقدية بنجاح', 201);
    } catch (error) {
      await transaction.rollback();
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async getWallet(req, res) {
    try {
      const wallet = await Wallet.findOne({
        where: { userId: req.user.id },
        include: [
          {
            model: Transaction,
            as: 'transactions',
            limit: 20,
            order: [['createdAt', 'DESC']]
          }
        ]
      });

      return ApiResponse.success(res, wallet);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new DriverController();
