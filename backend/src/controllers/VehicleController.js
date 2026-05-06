const VehicleService = require('../services/VehicleService');

class VehicleController {
  static async addVehicle(req, res) {
    try {
      const {
        plateNumber,
        make,
        model,
        year,
        color,
        capacity,
        vehicleType,
        registrationNumber,
        currentMileage,
      } = req.body;

      const vehicle = await VehicleService.createVehicle(req.userId, {
        plateNumber,
        make,
        model,
        year,
        color,
        capacity,
        vehicleType,
        registrationNumber,
        currentMileage,
      });

      res.status(201).json({
        message: 'Vehicle added successfully',
        vehicle,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async updateMileage(req, res) {
    try {
      const { vehicleId } = req.params;
      const { currentMileage, rideId } = req.body;

      const result = await VehicleService.updateVehicleMileage(vehicleId, {
        currentMileage,
        rideId,
      });

      if (result.maintenanceAlert) {
        // Emit socket event for maintenance alert
        req.app.io.emit('maintenance:alert', {
          vehicleId,
          message: result.tracking.alertMessage,
        });
      }

      res.status(200).json({
        message: 'Mileage updated successfully',
        ...result,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getMileageHistory(req, res) {
    try {
      const { vehicleId } = req.params;

      const history = await VehicleService.getMileageHistory(vehicleId);

      res.status(200).json(history);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getVehicle(req, res) {
    try {
      const { vehicleId } = req.params;

      const vehicle = await VehicleService.getVehicleById(vehicleId);

      if (!vehicle) {
        return res.status(404).json({ error: 'Vehicle not found' });
      }

      res.status(200).json(vehicle);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = VehicleController;
