const { Ride, DriverResponse, User, Driver, MileageTracking } = require('../models');
const { sequelize } = require('../models');

class RideService {
  static async createRide(clientId, rideData) {
    try {
      const ride = await Ride.create({
        clientId,
        ...rideData,
      });

      return ride;
    } catch (error) {
      throw new Error(`Create ride failed: ${error.message}`);
    }
  }

  static async scheduleRide(clientId, rideData) {
    try {
      const ride = await this.createRide(clientId, {
        ...rideData,
        status: 'scheduled',
      });

      return ride;
    } catch (error) {
      throw new Error(`Schedule ride failed: ${error.message}`);
    }
  }

  static async getRideById(rideId) {
    try {
      const ride = await Ride.findByPk(rideId, {
        include: [
          { association: 'client' },
          { association: 'driver' },
          'vehicle',
        ],
      });

      return ride;
    } catch (error) {
      throw new Error(`Get ride failed: ${error.message}`);
    }
  }

  static async notifyDrivers(rideId) {
    try {
      const ride = await this.getRideById(rideId);
      
      // Get available drivers within a certain radius
      const drivers = await Driver.findAll({
        where: { status: 'available', isActive: true },
        include: ['user'],
      });

      return drivers;
    } catch (error) {
      throw new Error(`Notify drivers failed: ${error.message}`);
    }
  }

  static async updateRideStatus(rideId, status) {
    try {
      const ride = await Ride.update(
        { status },
        { where: { id: rideId } }
      );

      return ride;
    } catch (error) {
      throw new Error(`Update ride status failed: ${error.message}`);
    }
  }

  static async completeRide(rideId, completionData) {
    try {
      const ride = await Ride.update(
        {
          status: 'completed',
          actualDropoffTime: new Date(),
          actualFare: completionData.actualFare,
          paymentStatus: 'completed',
        },
        { where: { id: rideId } }
      );

      return ride;
    } catch (error) {
      throw new Error(`Complete ride failed: ${error.message}`);
    }
  }
}

module.exports = RideService;
