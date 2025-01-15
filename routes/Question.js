const express = require('express');
const router = express.Router();
const questionsController = require('../controllers/QuestionsController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

router.get('/exam/:examType', jwtMiddleware, questionsController.getQuestions);
router.get("/search/:search_word", jwtMiddleware, questionsController.searchQuestions);
router.get("/filter", jwtMiddleware, questionsController.getFilters);

module.exports = router;
