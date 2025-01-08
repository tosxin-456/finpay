const express = require("express");
const router = express.Router();
const userAnswersController = require("../controllers/AnswerController");

router.post("/", userAnswersController.createUserAnswer);
router.get("/:user_id", userAnswersController.getUserAnswers);
router.put("/:user_answer_id", userAnswersController.updateUserAnswer);
router.delete("/:user_answer_id", userAnswersController.deleteUserAnswer);

module.exports = router;
