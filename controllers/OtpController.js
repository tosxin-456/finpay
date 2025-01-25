const generateOTP = require("../middlewares/optgenerator");
const OTP = require("../models/Otp");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { sendOtpEmail } = require("./sendEmail");


const verifyOtp = async (req, res) => {
    try {
        const { otp } = req.body;
        const { user_id } = req.params;

        if (!user_id || !otp) {
            return res.status(400).json({ message: "User ID and OTP are required." });
        }

        const otpRecord = await OTP.findOne({ where: { user_id, otp_code: otp } });
        if (!otpRecord) {
            return res.status(400).json({ message: "Invalid OTP." });
        }

        const otpCreatedAt = otpRecord.createdAt;
        const currentTime = new Date();
        const otpAgeInMinutes = (currentTime - otpCreatedAt) / 1000 / 60;

        if (otpAgeInMinutes > 7) {
            await OTP.destroy({ where: { user_id, otp_code: otp } });
            return res.status(400).json({ message: "OTP has expired. Please request a new one." });
        }

        const user = await User.findOne({ where: { user_id } });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        user.isVerified = true;
        await user.save();

        const token = jwt.sign(
            { id: user.user_id, email: user.email },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "OTP verified successfully",
            token,
            user,
        });
    } catch (error) {
        console.error("Error during OTP verification:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

const generateNewOtp = async (req, res) => {
    try {
        const { user_id } = req.params;
        const otp = generateOTP()
        // console.log(otp)
        await OTP.destroy({ where: { user_id } });
        const user = await User.findOne({ user_id });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        const newOtpRecord = await OTP.create({
            user_id,
            otp_code: otp,
        });
    
        const subject = "Generate New Otp";
        const type = "forgotPassword"
        await sendOtpEmail(user.email, otp, user.firstName, subject, type);

        res.status(200).json({
            message: "OTP created successfully",
            otp
        });
    } catch (error) {
        console.error("Error generating new OTP:", error);
        throw new Error("Unable to generate new OTP.");
    }
};



module.exports = {
    verifyOtp,
    generateNewOtp
}