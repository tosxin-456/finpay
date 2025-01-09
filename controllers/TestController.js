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




module.exports = {
    createTest
}