const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Question = require("./Questions");
const Test = require("./Test"); // Import the Test model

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
            references: {
                model: Question,
                key: "id",
            },
        },
        test_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Test, // Establish foreign key relationship
                key: "id",
            },
        },
        selected_option: {
            type: DataTypes.ENUM("A", "B", "C", "D"),
            allowNull: false,
        },
        is_correct: {
            type: DataTypes.TINYINT,
            allowNull: false,
        },
        mode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        tableName: "user_answers",
        timestamps: true,
    }
);

// Define associations
UserAnswers.belongsTo(Question, { foreignKey: "question_id", as: "question" });
UserAnswers.belongsTo(Test, { foreignKey: "test_id", as: "test" }); // Association with Test

module.exports = UserAnswers;
