const express = require('express');
const RideController = require('../controllers/RideController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Client routes
router.post('/schedule', roleMiddleware('client', 'admin'), RideController.scheduleRide);
router.get('/:rideId', RideController.getRide);

// Driver routes
router.post('/:rideId/accept', roleMiddleware('driver', 'admin'), RideController.acceptRide);
router.post('/:rideId/complete', roleMiddleware('driver', 'admin'), RideController.completeRide);
router.get('/driver/stats/response', roleMiddleware('driver', 'admin'), RideController.getDriverResponseStats);

module.exports = router;
