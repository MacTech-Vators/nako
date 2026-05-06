const express = require('express');
const AuthController = require('../controllers/AuthController');

const router = express.Router();

// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Protected routes
router.post('/register-driver', (req, res, next) => {
  const { authMiddleware } = require('../middleware/auth');
  authMiddleware(req, res, () => {
    AuthController.registerDriver(req, res);
  });
});

module.exports = router;
