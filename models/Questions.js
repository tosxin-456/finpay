const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const UserAnswers = require('./Answers');

// Define the Questions model
const Question = sequelize.define(
    'Question',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        year: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        year_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        question: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        image: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        examType: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        subject: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        subject_id: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        correctAnswer: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        explanation: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        option_a: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        option_b: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        option_c: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        option_d: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
    },
    {
        tableName: 'questions', // Matches the SQL table name
        timestamps: false, // Assuming no createdAt or updatedAt fields in the table
    }
);

// Question.hasMany(sequelize.models.UserAnswers, { foreignKey: 'question_id' });


module.exports = Question;
