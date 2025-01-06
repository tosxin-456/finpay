const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Year = sequelize.define('Year', {
  year_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'years',
});

module.exports = Year;
