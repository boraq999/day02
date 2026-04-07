const { SubscriptionPlan, StoreSubscription, Store } = require('../models');
const { SUBSCRIPTION_STATUS } = require('../config/constants');
const { sequelize } = require('../config/db');

class SubscriptionService {
  async createPlan(planData) {
    return await SubscriptionPlan.create(planData);
  }

  async getPlans(activeOnly = false) {
    const where = {};
    if (activeOnly) where.isActive = true;

    return await SubscriptionPlan.findAll({
      where,
      order: [['monthlyFee', 'ASC']]
    });
  }

  async getPlan(planId) {
    return await SubscriptionPlan.findByPk(planId);
  }

  async updatePlan(planId, updates) {
    const plan = await SubscriptionPlan.findByPk(planId);
    if (!plan) {
      throw new Error('خطة الاشتراك غير موجودة');
    }

    return await plan.update(updates);
  }

  async subscribeStore(storeId, planId, startDate, endDate) {
    const transaction = await sequelize.transaction();

    try {
      const store = await Store.findByPk(storeId);
      if (!store) {
        throw new Error('المتجر غير موجود');
      }

      const plan = await SubscriptionPlan.findByPk(planId);
      if (!plan || !plan.isActive) {
        throw new Error('خطة الاشتراك غير متاحة');
      }

      // Check for existing active subscription
      const existingSubscription = await StoreSubscription.findOne({
        where: {
          storeId,
          status: SUBSCRIPTION_STATUS.ACTIVE
        }
      });

      if (existingSubscription) {
        // Cancel existing subscription
        await existingSubscription.update({
          status: SUBSCRIPTION_STATUS.CANCELLED
        }, { transaction });
      }

      const subscription = await StoreSubscription.create({
        storeId,
        planId,
        startDate,
        endDate,
        status: SUBSCRIPTION_STATUS.ACTIVE
      }, { transaction });

      await transaction.commit();

      return await StoreSubscription.findByPk(subscription.id, {
        include: [
          { model: Store, as: 'store' },
          { model: SubscriptionPlan, as: 'plan' }
        ]
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getStoreSubscription(storeId) {
    return await StoreSubscription.findOne({
      where: {
        storeId,
        status: SUBSCRIPTION_STATUS.ACTIVE
      },
      include: [{ model: SubscriptionPlan, as: 'plan' }]
    });
  }

  async cancelSubscription(subscriptionId) {
    const subscription = await StoreSubscription.findByPk(subscriptionId);
    if (!subscription) {
      throw new Error('الاشتراك غير موجود');
    }

    return await subscription.update({
      status: SUBSCRIPTION_STATUS.CANCELLED
    });
  }

  async checkExpiredSubscriptions() {
    const expiredSubscriptions = await StoreSubscription.findAll({
      where: {
        status: SUBSCRIPTION_STATUS.ACTIVE,
        endDate: {
          [sequelize.Sequelize.Op.lt]: new Date()
        }
      }
    });

    for (const subscription of expiredSubscriptions) {
      await subscription.update({
        status: SUBSCRIPTION_STATUS.EXPIRED
      });
    }

    return expiredSubscriptions.length;
  }

  async incrementUsage(storeId, type) {
    const subscription = await this.getStoreSubscription(storeId);
    
    if (!subscription) return;

    if (type === 'shipment') {
      await subscription.increment('shipmentsUsed');
    } else if (type === 'pickup') {
      await subscription.increment('pickupsUsed');
    }
  }
}

module.exports = new SubscriptionService();
