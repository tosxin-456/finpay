const express = require('express');
const { createTest, getUserAnswersTest } = require('../controllers/TestController');
const router = express.Router();


router.post('/:user_id', createTest);
router.get('/continue/:user_id', getUserAnswersTest);


module.exports = router;
