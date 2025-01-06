const express = require('express');
const router = express.Router();
const answersController = require('../controllers/AnswerController');

router.post('/', answersController.createAnswer);

router.get('/:user_id', answersController.getAnswer);

router.put('/:user_answer_id', answersController.updateAnswer);

router.delete('/:user_answer_id', answersController.deleteAnswer);

router.get('/user/:user_id', answersController.getAllAnswers);

module.exports = router;
