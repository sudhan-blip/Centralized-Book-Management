const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

class BookCopy extends Model {}

BookCopy.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    accession_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    location_id: {
      type: DataTypes.INTEGER,
    },
    status: {
      type: DataTypes.ENUM('available', 'issued', 'maintenance', 'lost'),
      defaultValue: 'available',
    },
  },
  {
    sequelize,
    modelName: 'BookCopy',
    tableName: 'book_copies',
    timestamps: true,
  }
);

module.exports = BookCopy;