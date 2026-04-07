const { Shipment, WarehouseSlot, Warehouse, Store, Zone } = require('../models');
const { SHIPMENT_STATUS } = require('../config/constants');
const { sequelize } = require('../config/db');

class WarehouseService {
  async getInboundShipments() {
    return await Shipment.findAll({
      where: { status: SHIPMENT_STATUS.PICKED_UP },
      include: [
        { model: Store, as: 'store' },
        { model: Zone, as: 'zone' }
      ],
      order: [['pickedUpAt', 'ASC']]
    });
  }

  async receiveShipment(shipmentId, warehouseId, aisle, shelf) {
    const transaction = await sequelize.transaction();

    try {
      const shipment = await Shipment.findByPk(shipmentId);

      if (!shipment) {
        throw new Error('الشحنة غير موجودة');
      }

      if (shipment.status !== SHIPMENT_STATUS.PICKED_UP) {
        throw new Error('لا يمكن استلام هذه الشحنة');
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
        }, { transaction });
      } else {
        await slot.update({ isOccupied: true }, { transaction });
      }

      await shipment.update({
        status: SHIPMENT_STATUS.IN_WAREHOUSE,
        warehouseId,
        warehouseSlotId: slot.id,
        warehouseReceivedAt: new Date()
      }, { transaction });

      await transaction.commit();

      return await Shipment.findByPk(shipmentId, {
        include: [
          { model: WarehouseSlot, as: 'warehouseSlot' },
          { model: Warehouse, as: 'warehouse' }
        ]
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getInventory(filters = {}) {
    const where = { status: SHIPMENT_STATUS.IN_WAREHOUSE };

    if (filters.zoneId) where.zoneId = filters.zoneId;

    return await Shipment.findAll({
      where,
      include: [
        { model: Store, as: 'store' },
        { model: Zone, as: 'zone' },
        { model: WarehouseSlot, as: 'warehouseSlot' }
      ],
      order: [['warehouseReceivedAt', 'ASC']]
    });
  }

  async releaseShipment(shipmentId) {
    const transaction = await sequelize.transaction();

    try {
      const shipment = await Shipment.findByPk(shipmentId, {
        include: [{ model: WarehouseSlot, as: 'warehouseSlot' }]
      });

      if (!shipment) {
        throw new Error('الشحنة غير موجودة');
      }

      if (shipment.status !== SHIPMENT_STATUS.IN_WAREHOUSE) {
        throw new Error('لا يمكن صرف هذه الشحنة');
      }

      // Free up the slot
      if (shipment.warehouseSlot) {
        await shipment.warehouseSlot.update({ isOccupied: false }, { transaction });
      }

      await shipment.update({
        status: SHIPMENT_STATUS.DISPATCHED,
        dispatchedAt: new Date()
      }, { transaction });

      await transaction.commit();

      return shipment;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = new WarehouseService();
