const express = require("express");
const router = express.Router();
const progressController = require("../controllers/ProgressController");

// Create a new progress record
router.post("/", progressController.createProgress);

// Get all progress records
router.get("/", progressController.getAllProgress);

// Get progress by user ID
router.get("/user/:user_id", progressController.getProgressByUserId);

module.exports = router;
