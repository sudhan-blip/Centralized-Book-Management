const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

class College extends Model {}

College.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'College',
    tableName: 'colleges',
    timestamps: true,
  }
);

module.exports = College;