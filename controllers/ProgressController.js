const Progress = require("../models/Progress");


// Create a new progress record
const createProgress = async (req, res) => {
    try {
        const { user_id, year, subject, correct, examType } = req.body;

        // Validate input
        if (!user_id || !year || !subject || correct === undefined || !examType) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Create progress
        const newProgress = await Progress.create({
            user_id,
            year,
            subject,
            correct,
            examType
        });

        res.status(201).json({
            message: "Progress created successfully",
            data: newProgress
        });
    } catch (error) {
        console.error("Error creating progress:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Get all progress records
const getAllProgress = async (req, res) => {
    try {
        const progressRecords = await Progress.findAll();
        res.status(200).json(progressRecords);
    } catch (error) {
        console.error("Error fetching progress records:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Get progress by user ID
const getProgressByUserId = async (req, res) => {
    try {
        const { user_id } = req.params;
        const progressRecords = await Progress.findAll({ where: { user_id } });

        if (progressRecords.length === 0) {
            return res.status(404).json({ message: "No progress found for this user" });
        }

        res.status(200).json(progressRecords);
    } catch (error) {
        console.error("Error fetching progress by user ID:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Export all controllers as an object
module.exports = {
    createProgress,
    getAllProgress,
    getProgressByUserId
};
