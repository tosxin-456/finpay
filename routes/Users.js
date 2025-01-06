// routes/userRoutes.js
const express = require("express");
const { registerUser, loginUser, getUsers } = require("../controllers/userController");

const router = express.Router();

// User Registration and Login
router.post("/register", registerUser);
router.get("/", getUsers);
router.post("/login", loginUser);

module.exports = router;
