const shipmentService = require('../services/shipment.service');
const pickupService = require('../services/pickup.service');
const ApiResponse = require('../utils/apiResponse');
const { Store, Wallet, Settlement, Exchange } = require('../models');

class StoreController {
  async createShipment(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const shipment = await shipmentService.createShipment(store.id, req.body);
      return ApiResponse.success(res, shipment, 'تم إنشاء الشحنة بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async getShipments(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const shipments = await shipmentService.getStoreShipments(store.id, req.query);
      return ApiResponse.success(res, shipments);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getShipmentByWaybill(req, res) {
    try {
      const { waybillNumber } = req.params;
      const shipment = await shipmentService.getShipmentByWaybill(waybillNumber);
      return ApiResponse.success(res, shipment);
    } catch (error) {
      return ApiResponse.error(res, error.message, 404);
    }
  }

  async requestPickup(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const pickup = await pickupService.requestPickup(store.id, req.body);
      return ApiResponse.success(res, pickup, 'تم طلب التجميع بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async getPickups(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const pickups = await pickupService.getStorePickups(store.id);
      return ApiResponse.success(res, pickups);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getWallet(req, res) {
    try {
      const wallet = await Wallet.findOne({
        where: { userId: req.user.id }
      });

      if (!wallet) {
        return ApiResponse.notFound(res, 'المحفظة غير موجودة');
      }

      return ApiResponse.success(res, wallet);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getSettlements(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const settlements = await Settlement.findAll({
        where: { storeId: store.id },
        order: [['createdAt', 'DESC']]
      });

      return ApiResponse.success(res, settlements);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async requestExchange(req, res) {
    try {
      const store = await Store.findOne({ where: { userId: req.user.id } });
      
      if (!store) {
        return ApiResponse.notFound(res, 'المتجر غير موجود');
      }

      const exchange = await Exchange.create({
        storeId: store.id,
        ...req.body
      });

      return ApiResponse.success(res, exchange, 'تم طلب الاستبدال بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
}

module.exports = new StoreController();
