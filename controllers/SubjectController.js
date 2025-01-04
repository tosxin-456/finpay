const Subject = require("../models/Subject");

// Add a new subject
const addSubject = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Subject name is required." });
    }

    const existingSubject = await Subject.findOne({ where: { name } });
    if (existingSubject) {
      return res.status(400).json({ message: "Subject already exists." });
    }

    const subject = await Subject.create({ name });
    res.status(200).json({ message: "Subject added successfully.", subject });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// Get all subjects
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.findAll();
    if (!subjects.length) {
      return res.status(404).json({ message: "No subjects found." });
    }

    res.status(200).json(subjects);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// Update a subject by ID
const updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Subject name is required." });
    }

    const subject = await Subject.findByPk(id);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found." });
    }

    subject.name = name;
    await subject.save();

    res.status(200).json({ message: "Subject updated successfully.", subject });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// Delete a subject by ID
const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const subject = await Subject.findByPk(id);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found." });
    }

    await subject.destroy();
    res.status(200).json({ message: "Subject deleted successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

module.exports = {
  addSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
};
