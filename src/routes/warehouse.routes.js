const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const warehouseController = require('../controllers/warehouse.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isWarehouseManager } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isWarehouseManager);

router.get('/inbound', warehouseController.getInbound);
router.get('/inventory', warehouseController.getInventory);

router.put('/receive/:shipmentId',
  [
    body('warehouseId').isInt().withMessage('معرف المخزن مطلوب'),
    body('aisle').notEmpty().withMessage('رقم الممر مطلوب'),
    body('shelf').notEmpty().withMessage('رقم الرف مطلوب')
  ],
  validate,
  warehouseController.receiveShipment
);

router.put('/release/:shipmentId', warehouseController.releaseShipment);

module.exports = router;
