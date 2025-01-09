const express = require('express');
const router = express.Router();
const questionsController = require('../controllers/QuestionsController');

router.get('/exam/:examType', questionsController.getQuestions);
router.get("/search", questionsController.searchQuestions);
router.get("/filter", questionsController.getFilters);

module.exports = router;
