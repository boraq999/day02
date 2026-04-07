const authService = require('../services/auth.service');
const ApiResponse = require('../utils/apiResponse');
const { User, Store, Zone, SubscriptionPlan, StoreSubscription, Shipment, Settlement } = require('../models');
const { ROLES } = require('../config/roles');

class AdminController {
  async createUser(req, res) {
    try {
      const user = await authService.createUser(req.body);
      return ApiResponse.success(res, user, 'تم إنشاء المستخدم بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);
      
      if (!user) {
        return ApiResponse.notFound(res, 'المستخدم غير موجود');
      }

      await user.update(req.body);
      return ApiResponse.success(res, user, 'تم تحديث المستخدم بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getUsers(req, res) {
    try {
      const { role, status } = req.query;
      const where = {};
      
      if (role) where.role = role;
      if (status) where.status = status;

      const users = await User.findAll({ where });
      return ApiResponse.success(res, users);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async createStore(req, res) {
    try {
      const store = await Store.create(req.body);
      return ApiResponse.success(res, store, 'تم إنشاء المتجر بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async updateStore(req, res) {
    try {
      const { id } = req.params;
      const store = await Store.findByPk(id);
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      await store.update(req.body);
      return ApiResponse.success(res, store, 'تم تحديث المتجر بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getStores(req, res) {
    try {
      const stores = await Store.findAll({
        include: [
          { model: User, as: 'user' },
          { model: Zone, as: 'zone' }
        ]
      });
      return ApiResponse.success(res, stores);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async createSubscriptionPlan(req, res) {
    try {
      const plan = await SubscriptionPlan.create(req.body);
      return ApiResponse.success(res, plan, 'تم إنشاء خطة الاشتراك بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async subscribeStore(req, res) {
    try {
      const { id } = req.params;
      const { planId, startDate, endDate } = req.body;

      const store = await Store.findByPk(id);
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const plan = await SubscriptionPlan.findByPk(planId);
      if (!plan) {
        return ApiResponse.notFound(res, 'خطة الاشتراك غير موجودة');
      }

      const subscription = await StoreSubscription.create({
        storeId: id,
        planId,
        startDate,
        endDate
      });

      return ApiResponse.success(res, subscription, 'تم تفعيل الاشتراك بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async getAllShipments(req, res) {
    try {
      const { status, storeId } = req.query;
      const where = {};
      
      if (status) where.status = status;
      if (storeId) where.storeId = storeId;

      const shipments = await Shipment.findAll({
        where,
        include: [
          { model: Store, as: 'store' },
          { model: Zone, as: 'zone' }
        ],
        order: [['createdAt', 'DESC']]
      });

      return ApiResponse.success(res, shipments);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async approveSettlement(req, res) {
    try {
      const { id } = req.params;
      const settlement = await Settlement.findByPk(id);

      if (!settlement) {
        return ApiResponse.notFound(res, 'التسوية غير موجودة');
      }

      await settlement.update({
        status: 'approved',
        approvedBy: req.user.id,
        approvedAt: new Date()
      });

      return ApiResponse.success(res, settlement, 'تم اعتماد التسوية بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new AdminController();
