const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const dispatcherController = require('../controllers/dispatcher.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isDispatcher } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isDispatcher);

router.get('/ready', dispatcherController.getReadyShipments);

router.post('/assign',
  [
    body('shipmentId').isInt().withMessage('معرف الشحنة مطلوب'),
    body('driverId').isInt().withMessage('معرف السائق مطلوب')
  ],
  validate,
  dispatcherController.assignShipment
);

router.put('/fee/:shipmentId',
  [
    body('deliveryFee').isFloat({ min: 0 }).withMessage('أجرة التوصيل مطلوبة')
  ],
  validate,
  dispatcherController.updateFee
);

router.post('/runsheets',
  [
    body('driverId').isInt().withMessage('معرف السائق مطلوب'),
    body('shipmentIds').isArray({ min: 1 }).withMessage('يجب تحديد شحنة واحدة على الأقل')
  ],
  validate,
  dispatcherController.createRunsheet
);

router.get('/runsheets', dispatcherController.getRunsheets);
router.put('/runsheets/:id/close', dispatcherController.closeRunsheet);

module.exports = router;
