const ApiResponse = require('../utils/apiResponse');
const { ROLES } = require('../config/roles');

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return ApiResponse.unauthorized(res, 'يجب تسجيل الدخول أولاً');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return ApiResponse.forbidden(res, 'ليس لديك صلاحية للوصول إلى هذا المورد');
    }

    next();
  };
};

const isAdmin = authorize(ROLES.ADMIN);
const isStore = authorize(ROLES.STORE);
const isPicker = authorize(ROLES.PICKER);
const isWarehouseManager = authorize(ROLES.WAREHOUSE_MANAGER);
const isDispatcher = authorize(ROLES.DISPATCHER);
const isDriver = authorize(ROLES.DRIVER);

module.exports = {
  authorize,
  isAdmin,
  isStore,
  isPicker,
  isWarehouseManager,
  isDispatcher,
  isDriver
};
