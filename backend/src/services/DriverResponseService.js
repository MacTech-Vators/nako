const { DriverResponse, Ride, Driver } = require('../models');

class DriverResponseService {
  static async recordDriverResponse(rideId, driverId, responseData) {
    try {
      const response = await DriverResponse.create({
        rideId,
        driverId,
        responseStatus: responseData.responseStatus,
        respondedAt: new Date(),
        responseTime: responseData.responseTime,
        location: responseData.location,
        estimatedArrival: responseData.estimatedArrival,
        notes: responseData.notes,
      });

      // If accepted, update ride
      if (responseData.responseStatus === 'accepted') {
        await Ride.update(
          { driverId, status: 'accepted' },
          { where: { id: rideId } }
        );
      }

      return response;
    } catch (error) {
      throw new Error(`Record driver response failed: ${error.message}`);
    }
  }

  static async getDriverResponses(rideId) {
    try {
      const responses = await DriverResponse.findAll({
        where: { rideId },
        include: [{ model: Driver, include: ['user'] }],
        order: [['createdAt', 'ASC']],
      });

      return responses;
    } catch (error) {
      throw new Error(`Get driver responses failed: ${error.message}`);
    }
  }

  static async getDriverResponseStats(driverId) {
    try {
      const accepted = await DriverResponse.count({
        where: { driverId, responseStatus: 'accepted' },
      });

      const declined = await DriverResponse.count({
        where: { driverId, responseStatus: 'declined' },
      });

      const noResponse = await DriverResponse.count({
        where: { driverId, responseStatus: 'no_response' },
      });

      const totalResponses = accepted + declined + noResponse;
      const acceptanceRate = totalResponses > 0 ? (accepted / totalResponses) * 100 : 0;

      return {
        accepted,
        declined,
        noResponse,
        totalResponses,
        acceptanceRate: acceptanceRate.toFixed(2),
      };
    } catch (error) {
      throw new Error(`Get driver response stats failed: ${error.message}`);
    }
  }
}

module.exports = DriverResponseService;
