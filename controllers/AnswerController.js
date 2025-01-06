const Answers = require("../models/Answers");
const Progress = require("../models/Progress");

const createAnswer = async (req, res) => {
    try {
        const { user_id, examType, year, answers } = req.body;

        if (!user_id || !examType || !year) {
            return res.status(400).json({ error: 'user_id, examType, and year are required.' });
        }

        if (!answers || typeof answers !== 'object' || Object.keys(answers).length === 0) {
            return res.status(400).json({ error: 'Answers must be a non-empty object with arrays as values.' });
        }
        const sanitizedAnswers = Object.keys(answers).reduce((acc, subject) => {
            const subjectAnswers = answers[subject];

            if (!Array.isArray(subjectAnswers)) {
                throw new Error(`Answers for subject "${subject}" must be an array.`);
            }

            acc[subject] = subjectAnswers.map((answer) => (answer === null ? null : answer));
            return acc;
        }, {});

        const answer = await Answers.create({
            user_id,
            examType,
            year,
            answers: sanitizedAnswers, 
        });

        res.status(201).json(answer);
    } catch (error) {
        console.error('Error creating answer:', error);
        res.status(500).json({ error: error.message });
    }
};




const getAnswer = async (req, res) => {
    try {
        const { user_id, examType } = req.params;

        const answer = await Answers.findOne({
            where: { user_id, examType }
        });

        if (!answer) {
            return res.status(404).json({ message: "Answer not found" });
        }

        return res.status(200).json(answer);
    } catch (error) {
        console.error("Error fetching answer:", error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

const updateAnswer = async (req, res) => {
    try {
        const { user_answer_id } = req.params;
        const { user_id, examType, year, subject, answers } = req.body;

        const updatedAnswer = await Answers.update(
            { user_id, examType, year, subject, answers },
            { where: { user_answer_id }, returning: true }
        );

        if (updatedAnswer[0] === 0) {
            return res.status(404).json({ message: "Answer not found" });
        }

        return res.status(200).json({ message: "Answer updated successfully!", updatedAnswer: updatedAnswer[1][0] });
    } catch (error) {
        console.error("Error updating answer:", error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

const deleteAnswer = async (req, res) => {
    try {
        const { user_answer_id } = req.params;

        const deletedAnswer = await Answers.destroy({
            where: { user_answer_id }
        });

        if (deletedAnswer === 0) {
            return res.status(404).json({ message: "Answer not found" });
        }

        return res.status(200).json({ message: "Answer deleted successfully!" });
    } catch (error) {
        console.error("Error deleting answer:", error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

const getAllAnswers = async (req, res) => {
    try {
        const { user_id } = req.params;

        const answers = await Answers.findAll({
            where: { user_id }
        });

        if (answers.length === 0) {
            return res.status(404).json({ message: "No answers found for this user" });
        }

        return res.status(200).json(answers);
    } catch (error) {
        console.error("Error fetching answers:", error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

module.exports = {
    createAnswer,
    getAnswer,
    updateAnswer,
    deleteAnswer,
    getAllAnswers
};
