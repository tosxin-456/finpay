const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const UserAnswers = sequelize.define(
    "UserAnswers",
    {
        user_answer_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        question_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        selected_option: {
            type: DataTypes.ENUM("A", "B", "C", "D"),
            allowNull: false,
        },
        is_correct: {
            type: DataTypes.TINYINT,
            allowNull: false,
        },
    },
    {
        tableName: "user_answers",
    }
);

module.exports = UserAnswers;
