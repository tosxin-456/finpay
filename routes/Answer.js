const express = require("express");
const router = express.Router();
const userAnswersController = require("../controllers/AnswerController");
const jwtMiddleware = require("../middlewares/jwtMiddleware");

router.post("/", jwtMiddleware, userAnswersController.createUserAnswer);

router.get("/:user_id", jwtMiddleware, userAnswersController.getUserAnswers);

router.patch("/update/:user_id/:question_id/:test_id/:mode", jwtMiddleware, userAnswersController.updateUserAnswer);

router.get("/update/:user_id/:question_id/:test_id/:mode", jwtMiddleware, userAnswersController.checkAnswerExists);

router.delete("/:user_answer_id", jwtMiddleware, userAnswersController.deleteUserAnswer);

module.exports = router;
