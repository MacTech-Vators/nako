const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Driver = sequelize.define('Driver', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' },
  },
  licenseNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  licenseExpiry: DataTypes.DATE,
  licenseDocument: DataTypes.STRING,
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 5.0,
    validate: { min: 0, max: 5 },
  },
  totalTrips: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  totalEarnings: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  bankAccount: DataTypes.STRING,
  bankName: DataTypes.STRING,
  accountHolder: DataTypes.STRING,
  emergencyContact: DataTypes.STRING,
  emergencyContactPhone: DataTypes.STRING,
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  status: {
    type: DataTypes.ENUM('available', 'busy', 'offline'),
    defaultValue: 'offline',
  },
  currentLatitude: DataTypes.DECIMAL(10, 8),
  currentLongitude: DataTypes.DECIMAL(11, 8),
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE,
}, {
  timestamps: true,
  tableName: 'drivers',
});

module.exports = Driver;
