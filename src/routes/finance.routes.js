const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const financeService = require('../services/finance.service');
const ApiResponse = require('../utils/apiResponse');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');
const { ROLES } = require('../config/roles');

// Get my wallet
router.get('/wallet',
  authenticate,
  async (req, res) => {
    try {
      const wallet = await financeService.getWallet(req.user.id);
      if (!wallet) {
        return ApiResponse.notFound(res, 'المحفظة غير موجودة');
      }
      return ApiResponse.success(res, wallet);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Generate settlement for store
router.post('/settlements/generate',
  authenticate,
  authorize(ROLES.ADMIN),
  [
    body('storeId').isInt().withMessage('معرف المتجر مطلوب'),
    body('periodStart').isISO8601().withMessage('تاريخ بداية الفترة مطلوب'),
    body('periodEnd').isISO8601().withMessage('تاريخ نهاية الفترة مطلوب')
  ],
  validate,
  async (req, res) => {
    try {
      const { storeId, periodStart, periodEnd } = req.body;
      const settlement = await financeService.generateSettlement(storeId, periodStart, periodEnd);
      return ApiResponse.success(res, settlement, 'تم إنشاء التسوية بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Admin: Approve settlement
router.put('/settlements/:id/approve',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { id } = req.params;
      const settlement = await financeService.approveSettlement(id, req.user.id);
      return ApiResponse.success(res, settlement, 'تم اعتماد التسوية بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Store: Get my settlements
router.get('/settlements',
  authenticate,
  authorize(ROLES.STORE),
  async (req, res) => {
    try {
      const storeId = req.user.storeId;
      const settlements = await financeService.getSettlements(storeId, req.query);
      return ApiResponse.success(res, settlements);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Driver: Get my remittances
router.get('/remittances',
  authenticate,
  authorize(ROLES.DRIVER),
  async (req, res) => {
    try {
      const remittances = await financeService.getRemittances(req.user.id);
      return ApiResponse.success(res, remittances);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Get all settlements
router.get('/admin/settlements',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { Settlement } = require('../models');
      const settlements = await Settlement.findAll({
        include: ['store', 'approver'],
        order: [['createdAt', 'DESC']]
      });
      return ApiResponse.success(res, settlements);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Get all remittances
router.get('/admin/remittances',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { Remittance } = require('../models');
      const remittances = await Remittance.findAll({
        include: ['driver', 'receiver', 'runsheet'],
        order: [['createdAt', 'DESC']]
      });
      return ApiResponse.success(res, remittances);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

module.exports = router;
