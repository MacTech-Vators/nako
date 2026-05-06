const express = require('express');
const VehicleController = require('../controllers/VehicleController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);
router.use(roleMiddleware('driver', 'admin'));

// Vehicle routes
router.post('/add', VehicleController.addVehicle);
router.get('/:vehicleId', VehicleController.getVehicle);
router.post('/:vehicleId/mileage', VehicleController.updateMileage);
router.get('/:vehicleId/mileage-history', VehicleController.getMileageHistory);

module.exports = router;
