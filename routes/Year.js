const express = require("express");
const {
  addYear,
  getYears,
  updateYear,
  deleteYear,
} = require("../controllers/YearController");

const router = express.Router();

// Year CRUD Routes
router.post("/", addYear); // Add a new year
router.get("/", getYears); // Get all years
router.put("/:id", updateYear); // Update a year by ID
router.delete("/:id", deleteYear); // Delete a year by ID

module.exports = router;
