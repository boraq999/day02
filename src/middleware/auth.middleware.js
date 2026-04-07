const jwt = require('jsonwebtoken');
const ApiResponse = require('../utils/apiResponse');
const { User } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return ApiResponse.unauthorized(res, 'لم يتم توفير رمز المصادقة');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return ApiResponse.unauthorized(res, 'المستخدم غير موجود');
    }

    if (user.status !== 'active') {
      return ApiResponse.forbidden(res, 'الحساب غير نشط');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return ApiResponse.unauthorized(res, 'رمز المصادقة غير صالح');
    }
    if (error.name === 'TokenExpiredError') {
      return ApiResponse.unauthorized(res, 'انتهت صلاحية رمز المصادقة');
    }
    return ApiResponse.error(res, 'خطأ في المصادقة', 500);
  }
};

module.exports = { authenticate };
