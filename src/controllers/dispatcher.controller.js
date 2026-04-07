const ApiResponse = require('../utils/apiResponse');
const { Shipment, Runsheet, User, Store, Zone } = require('../models');
const { SHIPMENT_STATUS, RUNSHEET_STATUS } = require('../config/constants');
const { generateRunsheetCode } = require('../utils/generateWaybill');

class DispatcherController {
  async getReadyShipments(req, res) {
    try {
      const { zoneId } = req.query;
      const where = { status: SHIPMENT_STATUS.DISPATCHED };

      if (zoneId) where.zoneId = zoneId;

      const shipments = await Shipment.findAll({
        where,
        include: [
          { model: Store, as: 'store' },
          { model: Zone, as: 'zone' }
        ],
        order: [['dispatchedAt', 'ASC']]
      });

      return ApiResponse.success(res, shipments);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async assignShipment(req, res) {
    try {
      const { shipmentId, driverId } = req.body;

      const shipment = await Shipment.findByPk(shipmentId);
      if (!shipment) {
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      const driver = await User.findByPk(driverId);
      if (!driver || driver.role !== 'driver') {
        return ApiResponse.error(res, 'السائق غير موجود', 400);
      }

      await shipment.update({ driverId });

      return ApiResponse.success(res, shipment, 'تم تعيين الشحنة للسائق بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async updateFee(req, res) {
    try {
      const { shipmentId } = req.params;
      const { deliveryFee } = req.body;

      const shipment = await Shipment.findByPk(shipmentId);
      if (!shipment) {
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      await shipment.update({ deliveryFee });

      return ApiResponse.success(res, shipment, 'تم تحديث الأجرة بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async createRunsheet(req, res) {
    try {
      const { driverId, shipmentIds, date } = req.body;

      const driver = await User.findByPk(driverId);
      if (!driver || driver.role !== 'driver') {
        return ApiResponse.error(res, 'السائق غير موجود', 400);
      }

      const code = generateRunsheetCode();

      const runsheet = await Runsheet.create({
        code,
        driverId,
        dispatcherId: req.user.id,
        date: date || new Date(),
        status: RUNSHEET_STATUS.OPEN,
        totalShipments: shipmentIds.length
      });

      // Update shipments
      await Shipment.update(
        {
          runsheetId: runsheet.id,
          driverId,
          status: SHIPMENT_STATUS.OUT_FOR_DELIVERY
        },
        { where: { id: shipmentIds } }
      );

      // Calculate total COD
      const shipments = await Shipment.findAll({
        where: { id: shipmentIds }
      });

      const totalCOD = shipments.reduce((sum, s) => sum + parseFloat(s.codAmount), 0);
      await runsheet.update({ totalCOD });

      return ApiResponse.success(res, runsheet, 'تم إنشاء قائمة السير بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }

  async getRunsheets(req, res) {
    try {
      const { status, driverId } = req.query;
      const where = {};

      if (status) where.status = status;
      if (driverId) where.driverId = driverId;

      const runsheets = await Runsheet.findAll({
        where,
        include: [
          { model: User, as: 'driver' },
          { model: User, as: 'dispatcher' }
        ],
        order: [['date', 'DESC']]
      });

      return ApiResponse.success(res, runsheets);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async closeRunsheet(req, res) {
    try {
      const { id } = req.params;

      const runsheet = await Runsheet.findByPk(id);
      if (!runsheet) {
        return ApiResponse.notFound(res, 'قائمة السير غير موجودة');
      }

      // Count delivered and returned shipments
      const shipments = await Shipment.findAll({
        where: { runsheetId: id }
      });

      const deliveredCount = shipments.filter(s => s.status === SHIPMENT_STATUS.DELIVERED).length;
      const returnedCount = shipments.filter(s => s.status === SHIPMENT_STATUS.RETURNED_TO_STORE).length;
      const collectedCOD = shipments
        .filter(s => s.status === SHIPMENT_STATUS.DELIVERED)
        .reduce((sum, s) => sum + parseFloat(s.codAmount), 0);

      await runsheet.update({
        status: RUNSHEET_STATUS.CLOSED,
        deliveredShipments: deliveredCount,
        returnedShipments: returnedCount,
        collectedCOD,
        closedAt: new Date()
      });

      return ApiResponse.success(res, runsheet, 'تم إغلاق قائمة السير بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new DispatcherController();
