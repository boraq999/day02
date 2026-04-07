const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const adminController = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isAdmin } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isAdmin);

// Users
router.post('/users',
  [
    body('name').notEmpty().withMessage('الاسم مطلوب'),
    body('email').isEmail().withMessage('البريد الإلكتروني غير صالح'),
    body('password').isLength({ min: 6 }).withMessage('كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
    body('phone').notEmpty().withMessage('رقم الهاتف مطلوب'),
    body('role').notEmpty().withMessage('الدور مطلوب')
  ],
  validate,
  adminController.createUser
);

router.put('/users/:id', adminController.updateUser);
router.get('/users', adminController.getUsers);

// Stores
router.post('/stores',
  [
    body('userId').isInt().withMessage('معرف المستخدم مطلوب'),
    body('name').notEmpty().withMessage('اسم المتجر مطلوب'),
    body('phone').notEmpty().withMessage('رقم الهاتف مطلوب'),
    body('address').notEmpty().withMessage('العنوان مطلوب'),
    body('zoneId').isInt().withMessage('المنطقة مطلوبة')
  ],
  validate,
  adminController.createStore
);

router.put('/stores/:id', adminController.updateStore);
router.get('/stores', adminController.getStores);

// Subscription Plans
router.post('/subscription-plans',
  [
    body('name').notEmpty().withMessage('اسم الخطة مطلوب'),
    body('monthlyFee').isFloat({ min: 0 }).withMessage('الرسوم الشهرية مطلوبة')
  ],
  validate,
  adminController.createSubscriptionPlan
);

// Store Subscriptions
router.post('/stores/:id/subscribe',
  [
    body('planId').isInt().withMessage('معرف الخطة مطلوب'),
    body('startDate').isISO8601().withMessage('تاريخ البداية مطلوب'),
    body('endDate').isISO8601().withMessage('تاريخ النهاية مطلوب')
  ],
  validate,
  adminController.subscribeStore
);

// Shipments
router.get('/shipments', adminController.getAllShipments);

// Settlements
router.put('/settlements/:id/approve', adminController.approveSettlement);

module.exports = router;
