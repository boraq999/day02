const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const driverController = require('../controllers/driver.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isDriver } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isDriver);

router.get('/runsheet', driverController.getRunsheet);
router.get('/wallet', driverController.getWallet);

router.put('/shipments/:id/deliver',
  [
    body('recipientName').notEmpty().withMessage('اسم المستلم مطلوب'),
    body('codCollected').optional().isFloat({ min: 0 }).withMessage('المبلغ المحصل يجب أن يكون رقماً')
  ],
  validate,
  driverController.deliverShipment
);

router.put('/shipments/:id/return',
  [
    body('failureReason').notEmpty().withMessage('سبب الفشل مطلوب')
  ],
  validate,
  driverController.returnShipment
);

router.post('/remittance',
  [
    body('totalAmount').isFloat({ min: 0 }).withMessage('المبلغ الإجمالي مطلوب')
  ],
  validate,
  driverController.createRemittance
);

module.exports = router;
