const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Answers Model
const Answers = sequelize.define('user_answers', {
    user_answer_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    examType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    answers: {
        type: DataTypes.JSON,
        allowNull: false
    }
}, {
    tableName: 'user_answers', 
    timestamps: false,      
});

module.exports = Answers;
