const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const Company = sequelize.define(
  "Companies",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    typeOfCompany: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    typeOfOrganization: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    numberOfPeople: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    companyLocation: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    apiKey:{
      type: DataTypes.STRING,
      allowNull: false,
    }
  },
  {
    tableName: "companies",
    timestamps: true,
  }
);

module.exports = Company;

