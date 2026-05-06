const AuthService = require('../services/AuthService');

class AuthController {
  static async register(req, res) {
    try {
      const { username, email, password, firstName, lastName, phoneNumber, role } = req.body;

      const result = await AuthService.registerUser({
        username,
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
        role: role || 'client',
      });

      res.status(201).json({
        message: 'User registered successfully',
        user: result.user,
        token: result.token,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      const result = await AuthService.loginUser(email, password);

      res.status(200).json({
        message: 'Login successful',
        user: result.user,
        token: result.token,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async registerDriver(req, res) {
    try {
      const { licenseNumber, licenseExpiry, licenseDocument } = req.body;

      const driver = await AuthService.registerDriver(req.userId, {
        licenseNumber,
        licenseExpiry,
        licenseDocument,
      });

      res.status(201).json({
        message: 'Driver registered successfully',
        driver,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = AuthController;
