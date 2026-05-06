const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Ride = sequelize.define('Ride', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  clientId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' },
  },
  driverId: {
    type: DataTypes.UUID,
    references: { model: 'drivers', key: 'id' },
  },
  vehicleId: {
    type: DataTypes.UUID,
    references: { model: 'vehicles', key: 'id' },
  },
  pickupLocation: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  dropoffLocation: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  pickupTime: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  estimatedDropoffTime: DataTypes.DATE,
  actualDropoffTime: DataTypes.DATE,
  passengersCount: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  rideType: {
    type: DataTypes.ENUM('shuttle', 'regular', 'premium'),
    defaultValue: 'shuttle',
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'accepted', 'started', 'completed', 'cancelled'),
    defaultValue: 'scheduled',
  },
  estimatedFare: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  actualFare: DataTypes.DECIMAL(10, 2),
  distance: DataTypes.DECIMAL(10, 2),
  duration: DataTypes.INTEGER,
  notes: DataTypes.TEXT,
  specialRequests: DataTypes.TEXT,
  cancellationReason: DataTypes.STRING,
  cancelledBy: DataTypes.ENUM('client', 'driver'),
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'completed', 'failed'),
    defaultValue: 'pending',
  },
  paymentMethod: {
    type: DataTypes.ENUM('cash', 'card', 'wallet'),
    defaultValue: 'cash',
  },
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE,
}, {
  timestamps: true,
  tableName: 'rides',
});

module.exports = Ride;
