const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Progress Model
const Progress = sequelize.define('progress', {
    user_progress_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false
    },
    correct: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    examType: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'progress', // This will map to your MySQL table
    timestamps: false,      // Disable createdAt and updatedAt
});

module.exports = Progress;
