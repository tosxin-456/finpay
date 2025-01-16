const UserAnswers = require("../models/Answers");
const Question = require("../models/Questions");

// Create a new user answer
const createUserAnswer = async (req, res) => {
    const { user_id, question_id, selected_option, is_correct, test_id, mode } = req.body;
    // console.log(req.body)
    try {
        const newAnswer = await UserAnswers.create({
            user_id,
            question_id,
            selected_option,
            is_correct,
            test_id,
            mode
        });

        return res.status(201).json({
            success: true,
            message: "Answer recorded successfully",
            data: newAnswer,
        });
    } catch (error) {
        console.error("Error creating user answer:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to record answer",
            error: error.message,
        });
    }
};

// Retrieve all answers for a specific user
const getUserAnswers = async (req, res) => {
    const { user_id } = req.params;

    try {
        const userAnswers = await UserAnswers.findAll({
            where: { user_id },
            include: {
                model: Question,
                as: "question",
                attributes: ['id', 'year', 'examType', 'question', 'image', 'subject', 'explanation', 'option_a', 'option_b', 'option_c', 'option_d', 'correctAnswer'
                ],
            }
        });

        return res.status(200).json({
            success: true,
            data: userAnswers,
        });
    } catch (error) {
        console.error("Error fetching user answers:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve answers",
            error: error.message,
        });
    }
};

const checkAnswerExists = async (req, res) => {
    const { user_id, question_id, mode, test_id } = req.params;

    try {
        // Query the database for the answer
        const answer = await UserAnswers.findOne({
            where: {
                user_id,
                question_id,
                mode,
                test_id
            },
        });

        // Respond based on whether the answer exists
        if (answer) {
            return res.status(200).json({
                success: true,
                answerExists: true,
                answer,
            });
        }

        return res.status(200).json({
            success: true,
            answerExists: false,
        });
    } catch (error) {
        console.error("Error checking answer:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to check answer",
            error: error.message,
        });
    }
};




// Update a specific user answer
const updateUserAnswer = async (req, res) => {
    const { user_id, question_id, mode, test_id } = req.params;
    const { selected_option, is_correct } = req.body;

    try {
        const updatedAnswer = await UserAnswers.update(
            { selected_option, is_correct },
            {
                where: {
                    user_id,
                    question_id,
                    mode,
                    test_id
                },
            }
        );

        if (updatedAnswer[0] === 0) {
            return res.status(404).json({
                success: false,
                message: "Answer not found or no changes made",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Answer updated successfully",
        });
    } catch (error) {
        console.error("Error updating answer:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to update answer",
            error: error.message,
        });
    }
};


// Delete a specific user answer
const deleteUserAnswer = async (req, res) => {
    const { user_answer_id } = req.params;

    try {
        const deleted = await UserAnswers.destroy({
            where: { user_answer_id },
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Answer not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Answer deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting answer:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to delete answer",
            error: error.message,
        });
    }
};

module.exports = {
    createUserAnswer,
    getUserAnswers,
    updateUserAnswer,
    deleteUserAnswer,
    checkAnswerExists
};
