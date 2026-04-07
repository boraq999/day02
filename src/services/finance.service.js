const { Wallet, Transaction, Settlement, Remittance, Shipment, Store } = require('../models');
const { TRANSACTION_TYPE, SETTLEMENT_STATUS } = require('../config/constants');
const { generateSettlementCode } = require('../utils/generateWaybill');
const { sequelize } = require('../config/db');

class FinanceService {
  async getWallet(userId) {
    return await Wallet.findOne({
      where: { userId },
      include: [
        {
          model: Transaction,
          as: 'transactions',
          limit: 20,
          order: [['createdAt', 'DESC']]
        }
      ]
    });
  }

  async createTransaction(walletId, type, amount, metadata = {}) {
    const transaction = await sequelize.transaction();

    try {
      const wallet = await Wallet.findByPk(walletId);

      if (!wallet) {
        throw new Error('المحفظة غير موجودة');
      }

      const balanceBefore = parseFloat(wallet.balance);
      const balanceAfter = balanceBefore + parseFloat(amount);

      await wallet.update({
        balance: balanceAfter
      }, { transaction });

      const txn = await Transaction.create({
        walletId,
        type,
        amount,
        balanceBefore,
        balanceAfter,
        ...metadata
      }, { transaction });

      await transaction.commit();

      return txn;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async generateSettlement(storeId, periodStart, periodEnd) {
    const transaction = await sequelize.transaction();

    try {
      // Get all delivered shipments in period
      const shipments = await Shipment.findAll({
        where: {
          storeId,
          status: 'delivered',
          deliveredAt: {
            [sequelize.Sequelize.Op.between]: [periodStart, periodEnd]
          }
        }
      });

      const totalCOD = shipments.reduce((sum, s) => sum + parseFloat(s.codAmount), 0);
      const totalFees = shipments.reduce((sum, s) => sum + parseFloat(s.deliveryFee) + parseFloat(s.urgentFee), 0);
      const netAmount = totalCOD - totalFees;

      const code = generateSettlementCode();

      const settlement = await Settlement.create({
        storeId,
        code,
        periodStart,
        periodEnd,
        totalCOD,
        totalFees,
        netAmount,
        totalShipments: shipments.length,
        status: SETTLEMENT_STATUS.PENDING
      }, { transaction });

      await transaction.commit();

      return settlement;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async approveSettlement(settlementId, adminId) {
    const transaction = await sequelize.transaction();

    try {
      const settlement = await Settlement.findByPk(settlementId);

      if (!settlement) {
        throw new Error('التسوية غير موجودة');
      }

      await settlement.update({
        status: SETTLEMENT_STATUS.APPROVED,
        approvedBy: adminId,
        approvedAt: new Date()
      }, { transaction });

      // Update store wallet
      const store = await Store.findByPk(settlement.storeId, {
        include: [{ model: User, as: 'user' }]
      });

      if (store && store.user) {
        const wallet = await Wallet.findOne({
          where: { userId: store.userId }
        });

        if (wallet) {
          const balanceBefore = parseFloat(wallet.balance);
          const amount = parseFloat(settlement.netAmount);
          const balanceAfter = balanceBefore + amount;

          await wallet.update({
            balance: balanceAfter,
            pendingBalance: parseFloat(wallet.pendingBalance) - amount
          }, { transaction });

          await Transaction.create({
            walletId: wallet.id,
            type: TRANSACTION_TYPE.SETTLEMENT,
            amount,
            balanceBefore,
            balanceAfter,
            settlementId,
            description: `تسوية ${settlement.code}`
          }, { transaction });
        }
      }

      await transaction.commit();

      return settlement;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getSettlements(storeId, filters = {}) {
    const where = { storeId };

    if (filters.status) where.status = filters.status;

    return await Settlement.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
  }

  async getRemittances(driverId) {
    return await Remittance.findAll({
      where: { driverId },
      order: [['createdAt', 'DESC']]
    });
  }
}

module.exports = new FinanceService();
