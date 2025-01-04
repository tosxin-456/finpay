const ModeType = require("../models/ModeType");

// Add a new mode type
const addModeType = async (req, res) => {
  try {
    const { modeType } = req.body;

    if (!modeType) {
      return res.status(400).json({ message: "Mode type is required." });
    }

    const existingModeType = await ModeType.findOne({ where: { modeType } });
    if (existingModeType) {
      return res.status(400).json({ message: "Mode type already exists." });
    }

    const newModeType = await ModeType.create({ modeType });
    res.status(200).json({ message: "Mode type added successfully.", modeType: newModeType });
  } catch (error) {
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

// Get all mode types
const getModeTypes = async (req, res) => {
  try {
    const modeTypes = await ModeType.findAll();
    if (!modeTypes.length) {
      return res.status(404).json({ message: "No mode types found." });
    }

    res.status(200).json(modeTypes);
  } catch (error) {
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

// Update a mode type by ID
const updateModeType = async (req, res) => {
  try {
    const { mode_type_id } = req.params;
    const { modeType } = req.body;

    if (!modeType) {
      return res.status(400).json({ message: "Mode type is required." });
    }

    const existingModeType = await ModeType.findByPk(mode_type_id);
    if (!existingModeType) {
      return res.status(404).json({ message: "Mode type not found." });
    }

    existingModeType.modeType = modeType;
    await existingModeType.save();

    res.status(200).json({ message: "Mode type updated successfully.", modeType: existingModeType });
  } catch (error) {
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

// Delete a mode type by ID
const deleteModeType = async (req, res) => {
  try {
    const { mode_type_id } = req.params;

    const existingModeType = await ModeType.findByPk(mode_type_id);
    if (!existingModeType) {
      return res.status(404).json({ message: "Mode type not found." });
    }

    await existingModeType.destroy();
    res.status(200).json({ message: "Mode type deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

module.exports = {
  addModeType,
  getModeTypes,
  updateModeType,
  deleteModeType,
};
