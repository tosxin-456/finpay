const express = require("express");
const {
  addModeType,
  getModeTypes,
  updateModeType,
  deleteModeType,
} = require("../controllers/ModeTypeController");

const router = express.Router();

// ModeType CRUD Routes
router.post("/", addModeType); // Add a new mode type
router.get("/", getModeTypes); // Get all mode types
router.put("/:mode_type_id", updateModeType); // Update a mode type by ID
router.delete("/:mode_type_id", deleteModeType); // Delete a mode type by ID

module.exports = router;
