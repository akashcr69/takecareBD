const express = require("express");

const {
  createInsuranceApplication,
  getInsuranceApplications,
} = require("../controllers/insuranceController");

const router = express.Router();

// Create insurance application
router.post("/", createInsuranceApplication);

// Get all insurance applications
router.get("/", getInsuranceApplications);

module.exports = router;