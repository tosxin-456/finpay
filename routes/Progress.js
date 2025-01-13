const express = require("express");
const router = express.Router();
const progressController = require("../controllers/ProgressController");
const jwtMiddleware = require("../middlewares/jwtMiddleware");

// Create a new progress record
router.post("/",jwtMiddleware, progressController.createProgress);

// Get all progress records
router.get("/", jwtMiddleware, progressController.getAllProgress);

// Get progress by user ID
router.get("/user/:user_id", jwtMiddleware, progressController.getProgressByUserId);

module.exports = router;
