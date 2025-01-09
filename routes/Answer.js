const express = require("express");
const router = express.Router();
const userAnswersController = require("../controllers/AnswerController");

router.post("/", userAnswersController.createUserAnswer);
router.get("/:user_id", userAnswersController.getUserAnswers);
router.patch("/update/:user_id/:question_id/:test_id/:mode", userAnswersController.updateUserAnswer);
router.get("/update/:user_id/:question_id/:test_id/:mode", userAnswersController.checkAnswerExists);
router.delete("/:user_answer_id", userAnswersController.deleteUserAnswer);

module.exports = router;
