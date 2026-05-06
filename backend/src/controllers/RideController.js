const RideService = require('../services/RideService');
const DriverResponseService = require('../services/DriverResponseService');

class RideController {
  static async scheduleRide(req, res) {
    try {
      const {
        pickupLocation,
        dropoffLocation,
        pickupTime,
        passengersCount,
        estimatedFare,
        specialRequests,
      } = req.body;

      const ride = await RideService.scheduleRide(req.userId, {
        pickupLocation,
        dropoffLocation,
        pickupTime,
        passengersCount,
        estimatedFare,
        specialRequests,
        rideType: 'shuttle',
      });

      // Notify nearby drivers
      const drivers = await RideService.notifyDrivers(ride.id);

      // Emit socket event to notify drivers
      req.app.io.emit('ride:new', {
        rideId: ride.id,
        ride,
        driverCount: drivers.length,
      });

      res.status(201).json({
        message: 'Ride scheduled successfully',
        ride,
        driversNotified: drivers.length,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getRide(req, res) {
    try {
      const ride = await RideService.getRideById(req.params.rideId);

      if (!ride) {
        return res.status(404).json({ error: 'Ride not found' });
      }

      res.status(200).json(ride);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async acceptRide(req, res) {
    try {
      const { rideId } = req.params;
      const { location, estimatedArrival } = req.body;

      const response = await DriverResponseService.recordDriverResponse(
        rideId,
        req.userId,
        {
          responseStatus: 'accepted',
          responseTime: Math.floor(Date.now() / 1000),
          location,
          estimatedArrival,
        }
      );

      // Notify client through socket
      req.app.io.emit('driver:accepted', {
        rideId,
        driverId: req.userId,
        estimatedArrival,
      });

      res.status(200).json({
        message: 'Ride accepted successfully',
        response,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async completeRide(req, res) {
    try {
      const { rideId } = req.params;
      const { actualFare } = req.body;

      await RideService.completeRide(rideId, { actualFare });

      res.status(200).json({
        message: 'Ride completed successfully',
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getDriverResponseStats(req, res) {
    try {
      const stats = await DriverResponseService.getDriverResponseStats(req.userId);

      res.status(200).json(stats);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = RideController;
