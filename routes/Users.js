const express = require("express");
const {
    registerUser,
    loginUser,
    getUsers,
    getSingleUser,
    updateUserDetails,
    updateProfileImage,
} = require("../controllers/userController");
const upload = require("../middlewares/upload");

const router = express.Router();

// User Registration and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Get all users
router.get("/", getUsers);

// Get a single user by ID
router.get("/:id", getSingleUser);

// Update user details
router.put("/:id", updateUserDetails);

// Update profile image
router.patch("/profile-image/:id", upload.single("profile_image"), updateProfileImage);

module.exports = router;
