const UserAnswers = require("../models/Answers");
const Question = require("../models/Questions");
const Test = require("../models/Test");


const createTest = async (req, res) => {
    try {
        const { user_id } = req.body;
        // console.log(user_id)
        if (!user_id) {
            return res.status(400).json({ message: "User type is required." });
        }

        const test = await Test.create({ user_id });
        res.status(201).json({ message: "Test created successfully.", data: test });
    } catch (error) {
        res.status(500).json({ message: "Internal server error.", error: error.message });
        console.log(error)
    }
};



const getUserAnswersTest = async (req, res) => {
    const { user_id } = req.params;
    const mode = "study"
    try {
        const userAnswers = await UserAnswers.findAll({
            where: { user_id, mode },
            include: [
                {
                    model: Test,
                    as: "test", // Include the associated test
                },
                {
                    model: Question,
                    as: "question", // Include the associated question
                },
            ],
        });

        // Group answers by test_id
        const groupedByTestId = userAnswers.reduce((acc, answer) => {
            const testId = answer.test_id;
            if (!acc[testId]) {
                acc[testId] = [];
            }
            acc[testId].push(answer);
            return acc;
        }, {});

        // Find tests with less than 40 answers
        const incompleteTests = Object.keys(groupedByTestId)
            .filter((testId) => groupedByTestId[testId].length < 40)
            .map((testId) => ({
                test_id: testId,
                answers: groupedByTestId[testId],
            }));

        if (incompleteTests.length > 0) {
            return res.status(200).json({
                success: true,
                message: "Found incomplete tests",
                data: incompleteTests,
            });
        }

        return res.status(200).json({
            success: true,
            message: "All tests are complete",
            data: [],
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




module.exports = {
    createTest,
    getUserAnswersTest
}