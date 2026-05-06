const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const DriverResponse = sequelize.define('DriverResponse', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  rideId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'rides', key: 'id' },
  },
  driverId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'drivers', key: 'id' },
  },
  responseStatus: {
    type: DataTypes.ENUM('accepted', 'declined', 'no_response'),
    defaultValue: 'no_response',
  },
  respondedAt: DataTypes.DATE,
  responseTime: DataTypes.INTEGER, // in seconds
  location: DataTypes.JSON, // driver location when responding
  estimatedArrival: DataTypes.INTEGER, // in minutes
  notes: DataTypes.TEXT,
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE,
}, {
  timestamps: true,
  tableName: 'driver_responses',
});

module.exports = DriverResponse;
