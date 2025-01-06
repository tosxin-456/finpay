const Year = require("../models/Year");

const addYear = async (req, res) => {
  try {
    const { year, subject } = req.body;

    if (!year) {
      return res.status(400).json({ message: "Year is required." });
    }

    const existingYear = await Year.findOne({ where: { year, subject } });
    if (existingYear) {
      return res.status(400).json({ message: "Year already exists." });
    }

    const newYear = await Year.create({ year, subject });
    res
      .status(200)
      .json({ message: "Year added successfully.", year: newYear });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const getYears = async (req, res) => {
  try {
    const years = await Year.findAll();
    if (!years.length) {
      return res.status(404).json({ message: "No years found." });
    }

    res.status(200).json(years);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const updateYear = async (req, res) => {
  try {
    const { id } = req.params;
    const { year } = req.body;

    if (!year) {
      return res.status(400).json({ message: "Year is required." });
    }

    const existingYear = await Year.findByPk(id);
    if (!existingYear) {
      return res.status(404).json({ message: "Year not found." });
    }

    existingYear.year = year;
    await existingYear.save();

    res
      .status(200)
      .json({ message: "Year updated successfully.", year: existingYear });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const deleteYear = async (req, res) => {
  try {
    const { id } = req.params;

    const existingYear = await Year.findByPk(id);
    if (!existingYear) {
      return res.status(404).json({ message: "Year not found." });
    }

    await existingYear.destroy();
    res.status(200).json({ message: "Year deleted successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

module.exports = {
  addYear,
  getYears,
  updateYear,
  deleteYear,
};
