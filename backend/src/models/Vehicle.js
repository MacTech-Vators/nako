const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Vehicle = sequelize.define('Vehicle', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  driverId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'drivers', key: 'id' },
  },
  plateNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  make: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  model: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  year: DataTypes.INTEGER,
  color: DataTypes.STRING,
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 4,
  },
  vehicleType: {
    type: DataTypes.ENUM('sedan', 'van', 'bus', 'suv'),
    defaultValue: 'sedan',
  },
  registrationNumber: {
    type: DataTypes.STRING,
    unique: true,
  },
  registrationExpiry: DataTypes.DATE,
  insuranceExpiry: DataTypes.DATE,
  currentMileage: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  maintenanceLastDate: DataTypes.DATE,
  maintenanceNextDue: DataTypes.DATE,
  mileagePerMaintenance: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 5000,
  },
  photos: DataTypes.JSON,
  inspectionReport: DataTypes.TEXT,
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE,
}, {
  timestamps: true,
  tableName: 'vehicles',
});

module.exports = Vehicle;
