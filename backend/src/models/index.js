const User = require('./User');
const Driver = require('./Driver');
const Vehicle = require('./Vehicle');
const Ride = require('./Ride');
const MileageTracking = require('./MileageTracking');
const DriverResponse = require('./DriverResponse');
const Review = require('./Review');
const { sequelize } = require('../config/database');

// Define associations
User.hasMany(Driver, { foreignKey: 'userId' });
Driver.belongsTo(User, { foreignKey: 'userId' });

Driver.hasMany(Vehicle, { foreignKey: 'driverId' });
Vehicle.belongsTo(Driver, { foreignKey: 'driverId' });

User.hasMany(Ride, { foreignKey: 'clientId', as: 'ridesByClient' });
Ride.belongsTo(User, { foreignKey: 'clientId', as: 'client' });

Driver.hasMany(Ride, { foreignKey: 'driverId', as: 'ridesByDriver' });
Ride.belongsTo(Driver, { foreignKey: 'driverId', as: 'driver' });

Vehicle.hasMany(Ride, { foreignKey: 'vehicleId' });
Ride.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

Vehicle.hasMany(MileageTracking, { foreignKey: 'vehicleId' });
MileageTracking.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

Ride.hasMany(MileageTracking, { foreignKey: 'rideId' });
MileageTracking.belongsTo(Ride, { foreignKey: 'rideId' });

Ride.hasMany(DriverResponse, { foreignKey: 'rideId' });
DriverResponse.belongsTo(Ride, { foreignKey: 'rideId' });

Driver.hasMany(DriverResponse, { foreignKey: 'driverId' });
DriverResponse.belongsTo(Driver, { foreignKey: 'driverId' });

Ride.hasMany(Review, { foreignKey: 'rideId' });
Review.belongsTo(Ride, { foreignKey: 'rideId' });

User.hasMany(Review, { foreignKey: 'reviewerId', as: 'reviewsGiven' });
Review.belongsTo(User, { foreignKey: 'reviewerId', as: 'reviewer' });

User.hasMany(Review, { foreignKey: 'recipientId', as: 'reviewsReceived' });
Review.belongsTo(User, { foreignKey: 'recipientId', as: 'recipient' });

module.exports = {
  User,
  Driver,
  Vehicle,
  Ride,
  MileageTracking,
  DriverResponse,
  Review,
  sequelize,
};
