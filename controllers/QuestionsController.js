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
    const { search_word } = req.params;
    const { year, subject, examType } = req.query;

    try {
        const baseFilters = {
            [Op.or]: [
                { question: { [Op.like]: `%${search_word}%` } },
                { option_a: { [Op.like]: `%${search_word}%` } },
                { option_b: { [Op.like]: `%${search_word}%` } },
                { option_c: { [Op.like]: `%${search_word}%` } },
                { option_d: { [Op.like]: `%${search_word}%` } },
                { examType: { [Op.like]: `%${search_word}%` } },
                { year: { [Op.like]: `%${search_word}%` } },
                { explanation: { [Op.like]: `%${search_word}%` } },
            ],
        };

        const additionalFilters = {};
        if (year) additionalFilters.year = year;
        if (subject) additionalFilters.subject = subject;
        if (examType) additionalFilters.examType = examType;

        const questions = await Question.findAll({
            where: {
                [Op.and]: [baseFilters, additionalFilters],
            },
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
            return res.status(404).json({ message: "No questions found matching the search criteria." });
        }
        // console.log(questions)
        res.status(200).json(questions);
    } catch (error) {
        console.error("Error searching questions:", error);
        res.status(500).json({ message: "Internal server error.", error: error.message });
    }
};

const getFilters = async (req, res) => {
    // console.log("here")
    try {
        const years = await Question.findAll({
            attributes: [[Question.sequelize.fn("DISTINCT", Question.sequelize.col("year")), "year"]],
            order: [["year", "ASC"]],
        });

        const subjects = await Question.findAll({
            attributes: [[Question.sequelize.fn("DISTINCT", Question.sequelize.col("subject")), "subject"]],
            order: [["subject", "ASC"]],
        });

        const examTypes = await Question.findAll({
            attributes: [[Question.sequelize.fn("DISTINCT", Question.sequelize.col("examType")), "examType"]],
            order: [["examType", "ASC"]],
        });

        res.status(200).json({
            years: years.map((item) => item.year),
            subjects: subjects.map((item) => item.subject),
            examTypes: examTypes.map((item) => item.examType),
        });
    } catch (error) {
        console.log(error)
        console.error("Error fetching filters:", error);
        res.status(500).json({ message: "Failed to fetch filter data.", error: error.message });
    }
};




module.exports = {
    searchQuestions,
    getQuestions,
    getFilters
};
