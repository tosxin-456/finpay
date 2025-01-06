const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Define the Questions model
const Question = sequelize.define('Question', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    examType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    questions: {
        type: DataTypes.JSONB,  // Use JSONB type to store the question and options data
        allowNull: false,
    },
}, {
    tableName: 'questions',
    timestamps: false, // Disable createdAt and updatedAt
});

module.exports = Question;
