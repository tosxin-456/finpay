const { Op } = require("sequelize");
const Question = require("../models/Questions");

const getQuestions = async (req, res) => {
    const { examType } = req.params;

    try {
        // Query the database with a filter for examType
        const questions = await Question.findAll({
            where: {
                examType: examType,
            },
        });

        if (!questions.length) {
            return res.status(404).json({ message: "No questions found for the specified exam type." });
        }

        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({ message: "Internal server error.", error: error.message });
    }
};


const searchQuestions = async (req, res) => {
    const { examType, year, subject, keyword } = req.query;

    try {
        const filters = {};

        if (examType) {
            filters.examType = examType;
        }
        if (year) {
            filters.year = year;
        }
        if (subject) {
            filters.subject = subject;
        }
        if (keyword) {
            filters.question = { [Op.like]: `%${keyword}%` };
        }

        const questions = await Question.findAll({
            where: filters,
            attributes: [
                "id",
                "year",
                "examType",
                "subject",
                "question",
                "option_a",
                "option_b",
                "option_c",
                "option_d",
                "correctAnswer",
                "explanation",
            ],
        });

        if (!questions.length) {
            return res
                .status(404)
                .json({ message: "No questions found matching the search criteria." });
        }

        res.status(200).json(questions); // Return data as-is for the frontend to process
    } catch (error) {
        console.error("Error searching questions:", error);
        res.status(500).json({ message: "Internal server error.", error: error.message });
    }
};



module.exports = {
    searchQuestions,
    getQuestions,
};
