const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Driver } = require('../models');

class AuthService {
  static async registerUser(userData) {
    try {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await User.create({
        ...userData,
        password: hashedPassword,
      });

      const token = jwt.sign(
        { userId: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRY }
      );

      return { user, token };
    } catch (error) {
      throw new Error(`Registration failed: ${error.message}`);
    }
  }

  static async loginUser(email, password) {
    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        throw new Error('User not found');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        throw new Error('Invalid password');
      }

      const token = jwt.sign(
        { userId: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRY }
      );

      return { user, token };
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  static async registerDriver(userId, driverData) {
    try {
      const driver = await Driver.create({
        userId,
        ...driverData,
      });

      return driver;
    } catch (error) {
      throw new Error(`Driver registration failed: ${error.message}`);
    }
  }
}

module.exports = AuthService;
