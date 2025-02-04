const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");
const Company = require("./Company");

const Appointment = sequelize.define(
    "Appointments",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            references: {
                model: User,
                key: "id",
            },
            onDelete: "CASCADE",
        },
        companyId: {
            type: DataTypes.INTEGER,
            references: {
                model: Company,
                key: "id",
            },
            onDelete: "CASCADE",
        },
        date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        link: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    },
    {
        tableName: "appointments",
        timestamps: true,
    }
);

User.hasMany(Appointment, { foreignKey: "userId" });
Appointment.belongsTo(User, { foreignKey: "userId" });

Company.hasMany(Appointment, { foreignKey: "companyId" });
Appointment.belongsTo(Company, { foreignKey: "companyId" });

module.exports = Appointment;
