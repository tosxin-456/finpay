const express = require("express");
const router = express.Router();
const otpController = require("../controllers/OtpController");

router.post("/verify-otp/:user_id", otpController.verifyOtp);

router.post("/generate-new-otp/:user_id", otpController.generateNewOtp);

module.exports = router;
