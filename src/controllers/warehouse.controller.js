const ApiResponse = require('../utils/apiResponse');
const { Shipment, WarehouseSlot, Warehouse, Store, Zone } = require('../models');
const { SHIPMENT_STATUS } = require('../config/constants');

class WarehouseController {
  async getInbound(req, res) {
    try {
      const shipments = await Shipment.findAll({
        where: { status: SHIPMENT_STATUS.PICKED_UP },
        include: [
          { model: Store, as: 'store' },
          { model: Zone, as: 'zone' }
        ],
        order: [['pickedUpAt', 'ASC']]
      });

      return ApiResponse.success(res, shipments);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async receiveShipment(req, res) {
    try {
      const { shipmentId } = req.params;
      const { warehouseId, aisle, shelf } = req.body;

      const shipment = await Shipment.findByPk(shipmentId);

      if (!shipment) {
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      if (shipment.status !== SHIPMENT_STATUS.PICKED_UP) {
        return ApiResponse.error(res, 'لا يمكن استلام هذه الشحنة', 400);
      }

      // Find or create warehouse slot
      let slot = await WarehouseSlot.findOne({
        where: { warehouseId, aisle, shelf }
      });

      if (!slot) {
        slot = await WarehouseSlot.create({
          warehouseId,
          aisle,
          shelf,
          isOccupied: true
        });
      } else {
        await slot.update({ isOccupied: true });
      }

      await shipment.update({
        status: SHIPMENT_STATUS.IN_WAREHOUSE,
        warehouseId,
        warehouseSlotId: slot.id,
        warehouseReceivedAt: new Date()
      });

      return ApiResponse.success(res, shipment, 'تم استلام الشحنة بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async getInventory(req, res) {
    try {
      const { zoneId, status } = req.query;
      const where = { status: SHIPMENT_STATUS.IN_WAREHOUSE };

      if (zoneId) where.zoneId = zoneId;

      const shipments = await Shipment.findAll({
        where,
        include: [
          { model: Store, as: 'store' },
          { model: Zone, as: 'zone' },
          { model: WarehouseSlot, as: 'warehouseSlot' }
        ],
        order: [['warehouseReceivedAt', 'ASC']]
      });

      return ApiResponse.success(res, shipments);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async releaseShipment(req, res) {
    try {
      const { shipmentId } = req.params;

      const shipment = await Shipment.findByPk(shipmentId, {
        include: [{ model: WarehouseSlot, as: 'warehouseSlot' }]
      });

      if (!shipment) {
        return ApiResponse.notFound(res, 'الشحنة غير موجودة');
      }

      if (shipment.status !== SHIPMENT_STATUS.IN_WAREHOUSE) {
        return ApiResponse.error(res, 'لا يمكن صرف هذه الشحنة', 400);
      }

      // Free up the slot
      if (shipment.warehouseSlot) {
        await shipment.warehouseSlot.update({ isOccupied: false });
      }

      await shipment.update({
        status: SHIPMENT_STATUS.DISPATCHED,
        dispatchedAt: new Date()
      });

      return ApiResponse.success(res, shipment, 'تم صرف الشحنة بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new WarehouseController();
