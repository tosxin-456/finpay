const express = require('express');
const router = express.Router();
const questionsController = require('../controllers/QuestionsController');

router.get('/:examType', questionsController.getQuestions);
router.get("/search", questionsController.searchQuestions);

module.exports = router;
