const { Runsheet, Shipment, User } = require('../models');
const { RUNSHEET_STATUS, SHIPMENT_STATUS } = require('../config/constants');
const { generateRunsheetCode } = require('../utils/generateWaybill');
const { sequelize } = require('../config/db');

class RunsheetService {
  async createRunsheet(driverId, dispatcherId, shipmentIds, date = null) {
    const transaction = await sequelize.transaction();

    try {
      const driver = await User.findByPk(driverId);
      if (!driver || driver.role !== 'driver') {
        throw new Error('السائق غير موجود');
      }

      const code = generateRunsheetCode();

      const runsheet = await Runsheet.create({
        code,
        driverId,
        dispatcherId,
        date: date || new Date(),
        status: RUNSHEET_STATUS.OPEN,
        totalShipments: shipmentIds.length
      }, { transaction });

      // Update shipments
      await Shipment.update(
        {
          runsheetId: runsheet.id,
          driverId,
          status: SHIPMENT_STATUS.OUT_FOR_DELIVERY
        },
        { 
          where: { id: shipmentIds },
          transaction
        }
      );

      // Calculate total COD
      const shipments = await Shipment.findAll({
        where: { id: shipmentIds }
      });

      const totalCOD = shipments.reduce((sum, s) => sum + parseFloat(s.codAmount), 0);
      await runsheet.update({ totalCOD }, { transaction });

      await transaction.commit();

      return await Runsheet.findByPk(runsheet.id, {
        include: [
          { model: User, as: 'driver' },
          { model: User, as: 'dispatcher' },
          { model: Shipment, as: 'shipments' }
        ]
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getRunsheet(runsheetId) {
    return await Runsheet.findByPk(runsheetId, {
      include: [
        { model: User, as: 'driver' },
        { model: User, as: 'dispatcher' },
        { model: Shipment, as: 'shipments', include: ['store', 'zone'] }
      ]
    });
  }

  async getDriverRunsheet(driverId) {
    return await Runsheet.findOne({
      where: {
        driverId,
        status: [RUNSHEET_STATUS.OPEN, RUNSHEET_STATUS.IN_PROGRESS]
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
  }

  async closeRunsheet(runsheetId) {
    const transaction = await sequelize.transaction();

    try {
      const runsheet = await Runsheet.findByPk(runsheetId);
      if (!runsheet) {
        throw new Error('قائمة السير غير موجودة');
      }

      // Count delivered and returned shipments
      const shipments = await Shipment.findAll({
        where: { runsheetId }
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
      }, { transaction });

      await transaction.commit();

      return runsheet;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getRunsheets(filters = {}) {
    const where = {};

    if (filters.status) where.status = filters.status;
    if (filters.driverId) where.driverId = filters.driverId;
    if (filters.date) where.date = filters.date;

    return await Runsheet.findAll({
      where,
      include: [
        { model: User, as: 'driver' },
        { model: User, as: 'dispatcher' }
      ],
      order: [['date', 'DESC']]
    });
  }
}

module.exports = new RunsheetService();
