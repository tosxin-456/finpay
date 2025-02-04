const express = require("express");

const upload = require("../middlewares/upload");
const jwtMiddleware = require("../middlewares/jwtMiddleware");
const { registerAdmin, loginAdmin, getAdmins, getSingleAdmin, updateAdminDetails, updateProfileImage } = require("../controllers/AdminController");

const router = express.Router();

// User Registration and Login
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Get all users
router.get("/", getAdmins);

// Get a single user by ID
router.get("/:id", getSingleAdmin);

// Update user details
router.put("/:id", updateAdminDetails);

router.patch("/profile-image/:id", upload.single("profile_image"), updateProfileImage);

// router.delete("/profile-image/:id", del);


module.exports = router;