const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

class Book extends Model {}

Book.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    publisher: {
      type: DataTypes.STRING(500),
    },
    edition: {
      type: DataTypes.STRING(100),
    },
    isbn: {
      type: DataTypes.STRING(20),
      unique: true,
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
    },
    purchase_date: {
      type: DataTypes.DATEONLY,
    },
    description: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,
    modelName: 'Book',
    tableName: 'books',
    timestamps: true,
  }
);

module.exports = Book;