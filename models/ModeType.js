const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ModeType = sequelize.define(
  "ModeType",
  {
    mode_type_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    modeType: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "mode_types",
    timestamps: false, // Disable createdAt and updatedAt
  }
);

module.exports = ModeType;
