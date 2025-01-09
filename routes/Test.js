const express = require('express');
const { createTest } = require('../controllers/TestController');
const router = express.Router();


router.post('/:user_id', createTest);

module.exports = router;
