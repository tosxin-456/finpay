const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User"); // Import the User model for foreign key relationship

const OTP = sequelize.define(
    "OTP",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: User, 
                key: "id",
            },
        },
        otp_code: {
            type: DataTypes.STRING(6), 
            allowNull: false,
        },
    },
    {
        tableName: "otp", 
        timestamps: true,
    }
);

// Define associations
OTP.belongsTo(User, { foreignKey: "user_id", as: "user" }); 

module.exports = OTP;
