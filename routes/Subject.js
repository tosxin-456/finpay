const express = require("express");
const {
  addSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
} = require("../controllers/SubjectController");

const router = express.Router();

// Subject CRUD Routes
router.post("/", addSubject); // Add a new subject
router.get("/", getSubjects); // Get all subjects
router.put("/:id", updateSubject); // Update a subject by ID
router.delete("/:id", deleteSubject); // Delete a subject by ID

module.exports = router;
