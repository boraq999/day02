const authService = require('../services/auth.service');
const ApiResponse = require('../utils/apiResponse');

class AuthController {
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      
      return ApiResponse.success(res, result, 'تم تسجيل الدخول بنجاح');
    } catch (error) {
      return ApiResponse.error(res, error.message, 401);
    }
  }

  async getProfile(req, res) {
    try {
      const user = await authService.getProfile(req.user.id);
      return ApiResponse.success(res, user);
    } catch (error) {
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new AuthController();
