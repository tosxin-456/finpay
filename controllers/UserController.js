const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const path = require("path");
const fs = require("fs");
const OTP = require("../models/Otp");
const generateOTP = require("../middlewares/optgenerator");

const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, password, gender } =
      req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phoneNumber ||
      !password ||
      !gender
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered." });
    }

    // Hash the user's password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user
    const user = await User.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      password: hashedPassword,
      gender,
    });

    // Generate OTP
    const otp = generateOTP();

    // Save OTP in the database
    await OTP.create({
      user_id: user.user_id,
      otp_code: otp,
    });

    res.status(200).json({
      message: "User registered successfully",
      user_id: user.user_id,
    });
  } catch (error) {
    console.error("Error during registration:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password." });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", token, user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    if (!users.length) {
      return res.status(404).json({ message: "No users found." });
    }

    res.status(200).json(users);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const getSingleUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch the user record by primary key
    const user = await User.findByPk(id);

    // If the user does not exist, return a 404 error
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Convert Sequelize model instance to plain JSON object
    const userData = user.toJSON();

    // Exclude sensitive fields
    const { password, createdAt, updatedAt, ...filteredData } = userData;
    if (filteredData.profile_image) {
      filteredData.profile_image = filteredData.profile_image.toString("base64");
    }
    res.status(200).json(filteredData);
  } catch (error) {
    // Handle any unexpected server errors
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};




const updateUserDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phoneNumber, gender, dob, country, state } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const updatedUser = await user.update({ firstName, lastName, email, phoneNumber, gender, dob, country, state });
    res.status(200).json({ user: updatedUser });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};



const updateProfileImage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Generate the file URL
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    // Update user profile with the new image URL
    await user.update({ profile_image: fileUrl });

    res.status(200).json({ message: "Profile image updated successfully.", profile_image: fileUrl });
  } catch (error) {
    console.error("Error updating profile image:", error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};




module.exports = {
  registerUser,
  loginUser,
  getUsers,
  getSingleUser,
  updateUserDetails,
  updateProfileImage,
};
