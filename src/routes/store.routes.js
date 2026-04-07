const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const storeController = require('../controllers/store.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isStore } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isStore);

// Shipments
router.post('/shipments',
  [
    body('recipientName').notEmpty().withMessage('اسم المستلم مطلوب'),
    body('recipientPhone').notEmpty().withMessage('رقم هاتف المستلم مطلوب'),
    body('recipientAddress').notEmpty().withMessage('عنوان المستلم مطلوب'),
    body('zoneId').isInt().withMessage('المنطقة مطلوبة'),
    body('codAmount').isFloat({ min: 0 }).withMessage('مبلغ التحصيل يجب أن يكون رقماً')
  ],
  validate,
  storeController.createShipment
);

router.get('/shipments', storeController.getShipments);
router.get('/shipments/:waybillNumber', storeController.getShipmentByWaybill);

// Pickups
router.post('/pickup',
  [
    body('type').notEmpty().withMessage('نوع التجميع مطلوب'),
    body('scheduledDate').isISO8601().withMessage('تاريخ التجميع مطلوب'),
    body('estimatedShipments').isInt({ min: 1 }).withMessage('عدد الشحنات المتوقع مطلوب')
  ],
  validate,
  storeController.requestPickup
);

router.get('/pickups', storeController.getPickups);

// Wallet & Settlements
router.get('/wallet', storeController.getWallet);
router.get('/settlements', storeController.getSettlements);

// Exchanges
router.post('/exchanges',
  [
    body('originalShipmentId').isInt().withMessage('معرف الشحنة الأصلية مطلوب'),
    body('reason').notEmpty().withMessage('سبب الاستبدال مطلوب')
  ],
  validate,
  storeController.requestExchange
);

module.exports = router;
