const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const exchangeService = require('../services/exchange.service');
const ApiResponse = require('../utils/apiResponse');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');
const { ROLES } = require('../config/roles');

// Store: Request exchange
router.post('/request',
  authenticate,
  authorize(ROLES.STORE),
  [
    body('originalShipmentId').isInt().withMessage('معرف الشحنة الأصلية مطلوب'),
    body('reason').notEmpty().withMessage('سبب الاستبدال مطلوب')
  ],
  validate,
  async (req, res) => {
    try {
      const { originalShipmentId, reason, notes } = req.body;
      const storeId = req.user.storeId; // Assuming store ID is in user object

      const exchange = await exchangeService.requestExchange(storeId, originalShipmentId, reason, notes);
      return ApiResponse.success(res, exchange, 'تم طلب الاستبدال بنجاح', 201);
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Store: Get my exchanges
router.get('/my-exchanges',
  authenticate,
  authorize(ROLES.STORE),
  async (req, res) => {
    try {
      const storeId = req.user.storeId;
      const exchanges = await exchangeService.getStoreExchanges(storeId, req.query);
      return ApiResponse.success(res, exchanges);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Get all exchanges
router.get('/',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const exchanges = await exchangeService.getAllExchanges(req.query);
      return ApiResponse.success(res, exchanges);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
);

// Admin: Approve exchange
router.put('/:id/approve',
  authenticate,
  authorize(ROLES.ADMIN),
  async (req, res) => {
    try {
      const { id } = req.params;
      const exchange = await exchangeService.approveExchange(id, req.user.id);
      return ApiResponse.success(res, exchange, 'تم اعتماد الاستبدال بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

// Admin: Reject exchange
router.put('/:id/reject',
  authenticate,
  authorize(ROLES.ADMIN),
  [
    body('reason').notEmpty().withMessage('سبب الرفض مطلوب')
  ],
  validate,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      const exchange = await exchangeService.rejectExchange(id, req.user.id, reason);
      return ApiResponse.success(res, exchange, 'تم رفض الاستبدال');
    } catch (error) {
      return ApiResponse.error(res, error.message, 400);
    }
  }
);

module.exports = router;
