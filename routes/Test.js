const express = require('express');
const { createTest, getUserAnswersTest } = require('../controllers/TestController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');
const router = express.Router();


router.post('/:user_id', jwtMiddleware, createTest);
router.get('/continue/:user_id', jwtMiddleware, getUserAnswersTest);


module.exports = router;
