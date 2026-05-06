const express = require('express');
const authRoutes = require('./auth');
const rideRoutes = require('./rides');
const vehicleRoutes = require('./vehicles');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/rides', rideRoutes);
router.use('/vehicles', vehicleRoutes);

// Health check
router.get('/status', (req, res) => {
  res.status(200).json({ status: 'API is running' });
});

module.exports = router;
