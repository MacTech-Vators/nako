const { Vehicle, MileageTracking, Driver } = require('../models');

class VehicleService {
  static async createVehicle(driverId, vehicleData) {
    try {
      const vehicle = await Vehicle.create({
        driverId,
        ...vehicleData,
      });

      return vehicle;
    } catch (error) {
      throw new Error(`Create vehicle failed: ${error.message}`);
    }
  }

  static async updateVehicleMileage(vehicleId, mileageUpdate) {
    try {
      const vehicle = await Vehicle.findByPk(vehicleId);

      if (!vehicle) {
        throw new Error('Vehicle not found');
      }

      const previousMileage = vehicle.currentMileage;
      const newMileage = mileageUpdate.currentMileage;
      const mileageCovered = newMileage - previousMileage;

      await Vehicle.update(
        { currentMileage: newMileage },
        { where: { id: vehicleId } }
      );

      // Check if maintenance is due
      const maintenanceAlert = mileageCovered >= vehicle.mileagePerMaintenance;

      // Create mileage tracking record
      const tracking = await MileageTracking.create({
        vehicleId,
        rideId: mileageUpdate.rideId,
        startMileage: previousMileage,
        endMileage: newMileage,
        mileageCovered,
        maintenanceAlert,
        alertMessage: maintenanceAlert 
          ? `Vehicle needs maintenance. Mileage covered: ${mileageCovered}km`
          : null,
      });

      // Update driver if maintenance alert
      if (maintenanceAlert) {
        const driver = await Driver.findByPk(vehicle.driverId);
        if (driver) {
          driver.update({
            // Could send notification here
          });
        }
      }

      return { vehicle, tracking, maintenanceAlert };
    } catch (error) {
      throw new Error(`Update vehicle mileage failed: ${error.message}`);
    }
  }

  static async getMileageHistory(vehicleId) {
    try {
      const mileageHistory = await MileageTracking.findAll({
        where: { vehicleId },
        order: [['createdAt', 'DESC']],
      });

      return mileageHistory;
    } catch (error) {
      throw new Error(`Get mileage history failed: ${error.message}`);
    }
  }

  static async getVehicleById(vehicleId) {
    try {
      const vehicle = await Vehicle.findByPk(vehicleId, {
        include: [{ model: Driver }],
      });

      return vehicle;
    } catch (error) {
      throw new Error(`Get vehicle failed: ${error.message}`);
    }
  }
}

module.exports = VehicleService;
