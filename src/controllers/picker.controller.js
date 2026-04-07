const ApiResponse = require('../utils/apiResponse');
const { Pickup, Shipment, Store } = require('../models');
const { PICKUP_STATUS, SHIPMENT_STATUS } = require('../config/constants');

class PickerController {
  async getTasks(req, res) {
    try {
      const pickups = await Pickup.findAll({
        where: {
          status: [PICKUP_STATUS.PENDING, PICKUP_STATUS.ASSIGNED],
          pickerId: [null, req.user.id]
        },
        include: [{ model: Store, as: 'store' }],
        order: [['scheduledDate', 'ASC']]
      });

      return ApiResponse.success(res, pickups);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async acceptTask(req, res) {
    try {
      const { id } = req.params;
      const pickup = await Pickup.findByPk(id);

      if (!pickup) {
        return ApiResponse.notFound(res, 'مهمة التجميع غير موجودة');
      }

      if (pickup.status !== PICKUP_STATUS.PENDING) {
        return ApiResponse.error(res, 'لا يمكن قبول هذه المهمة', 400);
      }

      await pickup.update({
        pickerId: req.user.id,
        status: PICKUP_STATUS.ASSIGNED,
        assignedAt: new Date()
      });

      return ApiResponse.success(res, pickup, 'تم قبول المهمة بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async startPickup(req, res) {
    try {
      const { id } = req.params;
      const pickup = await Pickup.findByPk(id);

      if (!pickup) {
        return ApiResponse.notFound(res, 'مهمة التجميع غير موجودة');
      }

      if (pickup.pickerId !== req.user.id) {
        return ApiResponse.forbidden(res, 'هذه المهمة ليست مخصصة لك');
      }

      await pickup.update({ status: PICKUP_STATUS.IN_PROGRESS });

      // Update shipments status
      await Shipment.update(
        { 
          status: SHIPMENT_STATUS.PICKUP_ASSIGNED,
          pickerId: req.user.id
        },
        { 
          where: { 
            storeId: pickup.storeId,
            status: SHIPMENT_STATUS.PICKUP_REQUESTED
          }
        }
      );

      return ApiResponse.success(res, pickup, 'تم بدء التجميع');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }

  async completePickup(req, res) {
    try {
      const { id } = req.params;
      const { actualShipments, notes } = req.body;

      const pickup = await Pickup.findByPk(id);

      if (!pickup) {
        return ApiResponse.notFound(res, 'مهمة التجميع غير موجودة');
      }

      if (pickup.pickerId !== req.user.id) {
        return ApiResponse.forbidden(res, 'هذه المهمة ليست مخصصة لك');
      }

      await pickup.update({
        status: PICKUP_STATUS.COMPLETED,
        actualShipments,
        notes,
        completedAt: new Date()
      });

      // Update shipments status
      await Shipment.update(
        { 
          status: SHIPMENT_STATUS.PICKED_UP,
          pickedUpAt: new Date()
        },
        { 
          where: { 
            storeId: pickup.storeId,
            pickerId: req.user.id,
            status: SHIPMENT_STATUS.PICKUP_ASSIGNED
          }
        }
      );

      return ApiResponse.success(res, pickup, 'تم إكمال التجميع بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new PickerController();
