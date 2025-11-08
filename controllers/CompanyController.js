const Company = require("../models/Company");
const User = require("../models/User");
const bcrypt = require("bcrypt");


// Create a new company

function generateApiKey(length = 30) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}:<>?';
    let apiKey = '';
    for (let i = 0; i < length; i++) {
        apiKey += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return apiKey;
}

// const key = generateApiKey()
// console.log(key)

const createCompany = async (req, res) => {
    try {
        const {
            name,
            email,
            typeOfCompany,
            typeOfOrganization,
            companyName,
            companySize,
            location
        } = req.body;

        if (!name || !email || !typeOfCompany || !typeOfOrganization || !companyName || !companySize || !location) {
            return res.status(400).json({ message: "All required fields must be provided." });
        }

        const defaultPassword = "12345678";
        const hashedPassword = await bcrypt.hash(defaultPassword, 10);

        // Generate API Key
        const apiKey = generateApiKey();

        // Create company with API key
        const newCompany = await Company.create({
            typeOfCompany,
            typeOfOrganization,
            companyName,
            companySize,
            location,
            apiKey
        });

        // Create company admin
        const newCompanyAdmin = await User.create({
            fullName: name,
            email,
            companyId: newCompany.id,
            phone: "",
            password: hashedPassword
        });

        res.status(201).json({
            message: "Company created successfully.",
            company: newCompany,
            admin: newCompanyAdmin,
            apiKey
        });
    } catch (error) {
        console.error("Error creating company:", error);
        res.status(500).json({ message: "Error creating company.", error: error.message });
    }
};



// Get all companies
const getCompanies = async (req, res) => {
    try {
        const companies = await Company.findAll();
        res.status(200).json({ message: "Companies retrieved successfully.", data: companies });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving companies.", error: error.message });
    }
};

// Get a single company by ID
const getCompanyById = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await Company.findByPk(id);

        if (!company) {
            return res.status(404).json({ message: "Company not found." });
        }

        res.status(200).json({ message: "Company retrieved successfully.", data: company });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving company.", error: error.message });
    }
};

// Update a company by ID
const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const { companyName, email } = req.body;

        const company = await Company.findByPk(id);

        if (!company) {
            return res.status(404).json({ message: "Company not found." });
        }

        await company.update({ companyName, email });
        res.status(200).json({ message: "Company updated successfully.", data: company });
    } catch (error) {
        res.status(500).json({ message: "Error updating company.", error: error.message });
    }
};

// Delete a company by ID
const deleteCompany = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const company = await Company.findByPk(id);

        if (!company) {
            return res.status(404).json({ message: "Company not found." });
        }

        await company.destroy();
        res.status(200).json({ message: "Company deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: "Error deleting company.", error: error.message });
    }
};

module.exports = {
    createCompany,
    getCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany,
};
