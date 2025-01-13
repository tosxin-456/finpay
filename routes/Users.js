const express = require("express");
const {
    registerUser,
    loginUser,
    getUsers,
    getSingleUser,
    updateUserDetails,
    updateProfileImage,
    sendEmailForForgot,
    verifyOTP,
    generateNewOtp,
    resetPassword,
} = require("../controllers/UserController");
const upload = require("../middlewares/upload");
const jwtMiddleware = require("../middlewares/jwtMiddleware");

const router = express.Router();

// User Registration and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Get all users
router.get("/", getUsers);

// Get a single user by ID
router.get("/:id",jwtMiddleware, getSingleUser);

// Update user details
router.put("/:id",jwtMiddleware, updateUserDetails);

router.post("/forgot-password/", sendEmailForForgot);

router.post("/verify-otp", verifyOTP);

router.patch("/update-password", resetPassword);

router.post("/generate-new-otp", generateNewOtp );
// Update profile image
router.patch("/profile-image/:id", jwtMiddleware, upload.single("profile_image"), updateProfileImage);

module.exports = router;
