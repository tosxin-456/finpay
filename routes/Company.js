const express = require("express");
const router = express.Router();
const {
    createCompany,
    getCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany,
} = require("../controllers/CompanyController");

// Route to create a new company
router.post("/", createCompany);

// Route to get all companies
router.get("/", getCompanies);

// Route to get a single company by ID
router.get("/companies/:id", getCompanyById);

// Route to update a company by ID
router.put("/companies/:id", updateCompany);

// Route to delete a company by ID
router.delete("/:id", deleteCompany);

module.exports = router;
