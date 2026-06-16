const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

class Location extends Model {}

Location.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    rack_no: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    column_no: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    row_no: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,
    modelName: 'Location',
    tableName: 'locations',
    timestamps: true,
  }
);

module.exports = Location;