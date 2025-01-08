// models/Profile.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Ensure this points to your DB config

const Profile = sequelize.define('Profile', {
    fullName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female', 'Other'),
        allowNull: false,
    },
    country: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    state: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    dob: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    profile_photo: {
        type: DataTypes.STRING, // Store the URL/path to the photo
        allowNull: true,
    },
}, {
    timestamps: true,
});

module.exports = Profile;
