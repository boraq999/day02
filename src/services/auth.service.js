const jwt = require('jsonwebtoken');
const { User, Wallet } = require('../models');

class AuthService {
  async login(email, password) {
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    if (user.status !== 'active') {
      throw new Error('الحساب غير نشط');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    return { user, token };
  }

  async createUser(userData) {
    const existingUser = await User.findOne({ where: { email: userData.email } });
    
    if (existingUser) {
      throw new Error('البريد الإلكتروني مستخدم بالفعل');
    }

    const user = await User.create(userData);
    
    // Create wallet for user
    await Wallet.create({ userId: user.id });

    return user;
  }

  async getProfile(userId) {
    const user = await User.findByPk(userId, {
      include: [{ model: Wallet, as: 'wallet' }]
    });
    
    if (!user) {
      throw new Error('المستخدم غير موجود');
    }

    return user;
  }
}

module.exports = new AuthService();
