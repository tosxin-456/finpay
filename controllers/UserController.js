require('dotenv').config()
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const path = require("path");
const fs = require("fs");
const OTP = require("../models/Otp");
const generateOTP = require("../middlewares/optgenerator");
const { sendOtpEmail } = require('./sendEmail');
const Company = require('../models/Company');

const registerUser = async (req, res) => {
  try {
    const { fullName, email, phoneNumber } =
      req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phoneNumber
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered." });
    }


    // Create the user
    const user = await User.create({
      firstName,
      lastName,
      email,
      phone: phoneNumber,
    });


    res.status(200).json({
      message: "User registered successfully",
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
      return res.status(400).json({ message: "Email and password are required." });
    }

    // Find user by email and include company details
    const user = await User.findOne({
      where: { id: 1 },
      include: [
        {
          model: Company,
          as: "Company", // Must match the alias in the association
          attributes: ["id", "companyName", "typeOfCompany", "apiKey", "numberOfPeople"], // Add more fields if needed
        },
      ],
      raw: false, // Ensure nested objects are returned
      nest: true, // Helps structure the data properly
    });


    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password." });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, companyId: user.companyId },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    // Convert Sequelize instance to plain JSON
    const userData = user.toJSON();

    res.status(200).json({
      message: "Login successful",
      token,
      user: userData, // Now it will be correctly serialized
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};


const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();

    res.status(200).json({ message: "Successfully retrived users.", users });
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
    const updates = req.body;

    const user = await User.findOne({ where: { id } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (updates.password) {
      const saltRounds = 10;
      updates.password = await bcrypt.hash(updates.password, saltRounds);
    }

    // Update user details
    await user.update(updates);

    res.status(200).json({ message: "User details updated successfully.", user });
  } catch (error) {
    console.error("Error updating User details:", error);
    console.log(error)
    res.status(500).json({
      message: "An error occurred while updating User details.",
      error: error.message
    });
  }
};



const updateProfileImage = async (req, res) => {
  try {
    // console.log("Received file:", req.file); // Debugging

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    const { id } = req.params;
    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Handle old profile image deletion
    const oldProfileImage = user.profile_image;
    if (oldProfileImage) {
      const oldFileName = path.basename(oldProfileImage);
      const oldFilePath = path.join(__dirname, "..", "uploads", oldFileName);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    // Save new profile image URL
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    await user.update({ profile_image: fileUrl });

    res.status(200).json({ message: "Profile image updated successfully.", profile_image: fileUrl });
  } catch (error) {
    console.error("Error updating profile image:", error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};


const sendEmailForForgot = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate request body
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Generate OTP
    const otp = generateOTP();

    // Save OTP to database
    await OTP.create({
      user_id: user.user_id,
      otp_code: otp,
    });

    const subject = "Reset Password";
    const type = "forgotPassword"
    await sendOtpEmail(email, otp, user.firstName, subject, type);

    // Send success response
    res.status(200).json({
      message: "OTP sent successfully.",
      user_id: user.user_id,
    });
  } catch (error) {
    console.error("Error generating OTP:", error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    // Find the user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Find the OTP record
    const otpRecord = await OTP.findOne({
      where: {
        user_id: user.user_id,
        otp_code: otp,
      },
    });
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    // Check if OTP has expired
    const OTP_EXPIRATION_TIME = 7 * 60 * 1000; // 7 minutes
    const currentTime = new Date();
    if (currentTime - new Date(otpRecord.createdAt) > OTP_EXPIRATION_TIME) {
      return res.status(400).json({ message: "OTP has expired." });
    }

    // OTP is valid
    return res.status(200).json({ message: "OTP is valid." });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return res.status(500).json({
      message: "Internal server error.",
      error: error.message,
    });
  }
};


const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    // Validate input
    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and new password are required." });
    }

    // Find the user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the user's password
    await User.update(
      { password: hashedPassword },
      { where: { user_id: user.user_id } }
    );

    // Return success response
    res.status(200).json({ message: "Password reset successfully." });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};



const generateNewOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const otp = generateOTP();
    // console.log("Generated OTP:", otp);
    const subject = "New Otp Forgot Password";
    const type = "forgotPassword"
    await sendOtpEmail(user.email, otp, user.firstName, subject, type);

    await OTP.destroy({ where: { user_id: user.user_id } });

    const newOtpRecord = await OTP.create({
      user_id: user.user_id,
      otp_code: otp,
    });

    res.status(200).json({
      message: "OTP created successfully",
    });
  } catch (error) {
    console.error("Error generating new OTP:", error);
    res.status(500).json({
      message: "Unable to generate new OTP. Please try again.",
    });
  }
};

// Delete a company by ID
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id)
    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "user not found." });
    }

    await user.destroy();
    res.status(200).json({ message: "user deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user.", error: error.message });
  }
};



const deleteProfileImage = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Check if there is an existing profile image
    if (user.profile_image) {
      const oldFileName = path.basename(user.profile_image);
      const oldFilePath = path.join(__dirname, "..", "uploads", oldFileName);

      // Delete the old profile image from the server
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }

      // Remove the profile image URL from the user record
      await user.update({ profile_image: null });

      return res.status(200).json({ message: "Profile image deleted successfully." });
    }

    res.status(400).json({ message: "No profile image to delete." });
  } catch (error) {
    console.error("Error deleting profile image:", error);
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
  sendEmailForForgot,
  resetPassword,
  verifyOTP,
  generateNewOtp,
  deleteProfileImage,
  deleteUser
};
