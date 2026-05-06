const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const MileageTracking = sequelize.define('MileageTracking', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  vehicleId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'vehicles', key: 'id' },
  },
  rideId: {
    type: DataTypes.UUID,
    references: { model: 'rides', key: 'id' },
  },
  startMileage: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  endMileage: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  mileageCovered: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  tripDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  fuelConsumption: DataTypes.DECIMAL(10, 2),
  maintenanceAlert: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  alertMessage: DataTypes.TEXT,
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE,
}, {
  timestamps: true,
  tableName: 'mileage_tracking',
});

module.exports = MileageTracking;
