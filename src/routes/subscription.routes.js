const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const subscriptionService = require('../services/subscription.service');
const ApiResponse = require('../utils/apiResponse');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');
const { ROLES } = require('../config/roles');

// Get all plans (public or authenticated)
router.get('/plans', async (req, res) => {
  try {
    const activeOnly = req.query.activeOnly === 'true';
    const plans = await subscriptionService.getPlans(activeOnly);
    return ApiResponse.success(res, plans);
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
});

// Get single plan
router.get('/plans/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await subscriptionService.getPlan(id);
    if (!plan) {
      return ApiResponse.notFound(res, 'خطة الاشتراك غير موجودة');
    }
    return ApiResponse.success(res, plan);
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
});

// Admin: Create plan
router.post('/plans',
  authenticate,
  authorize(ROLES.ADMIN),
  [
    body('name').notEmpty().withMessage('اسم الخطة مطلوب'),
    body('monthlyFee').isFloat({ min: 0 }).withMessage('الرسوم الشهرية مطلوبة'),
    body('includedShipments').isInt({ min: 0 }).withMessage('عدد الشحنات المجانية مطلوب'),
    body('freePickups').isInt({ min: 0 }).withMessage('عدد التجميعات المجانية مطلوب'),
    body('discountPercentage').isFloat({ min: 0, max: 100 }).withMessage('نسبة الخصم يجب أن تكون بين 0 و 100')
  ],
  validate,
  async (req, res) => {
    try {
      const plan = await subscriptionService.createPlan(req.body);
      return ApiResponse.success(res, plan, 'تم إنشاء خطة الاشتراك بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Admin: Update plan
router.put('/plans/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { id } = req.params;
      const plan = await subscriptionService.updatePlan(id, req.body);
      return ApiResponse.success(res, plan, 'تم تحديث خطة الاشتراك بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Admin: Subscribe store
router.post('/subscribe',
  authenticate,
  authorize(ROLES.ADMIN),
  [
    body('storeId').isInt().withMessage('معرف المتجر مطلوب'),
    body('planId').isInt().withMessage('معرف الخطة مطلوب'),
    body('startDate').isISO8601().withMessage('تاريخ البداية مطلوب'),
    body('endDate').isISO8601().withMessage('تاريخ النهاية مطلوب')
  ],
  validate,
  async (req, res) => {
    try {
      const { storeId, planId, startDate, endDate } = req.body;
      const subscription = await subscriptionService.subscribeStore(storeId, planId, startDate, endDate);
      return ApiResponse.success(res, subscription, 'تم تفعيل الاشتراك بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Store: Get my subscription
router.get('/my-subscription',
  authenticate,
  authorize(ROLES.STORE),
  async (req, res) => {
    try {
      const storeId = req.user.storeId;
      const subscription = await subscriptionService.getStoreSubscription(storeId);
      if (!subscription) {
        return ApiResponse.notFound(res, 'لا يوجد اشتراك نشط');
      }
      return ApiResponse.success(res, subscription);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Cancel subscription
router.put('/:id/cancel',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { id } = req.params;
      const subscription = await subscriptionService.cancelSubscription(id);
      return ApiResponse.success(res, subscription, 'تم إلغاء الاشتراك');
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

module.exports = router;
