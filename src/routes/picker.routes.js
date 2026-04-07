const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const pickerController = require('../controllers/picker.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isPicker } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, isPicker);

router.get('/tasks', pickerController.getTasks);
router.put('/tasks/:id/accept', pickerController.acceptTask);
router.put('/tasks/:id/start', pickerController.startPickup);
router.put('/tasks/:id/complete',
  [
    body('actualShipments').isInt({ min: 0 }).withMessage('عدد الشحنات الفعلي مطلوب')
  ],
  validate,
  pickerController.completePickup
);

module.exports = router;
