const express = require("express");
const {
  createAppointment,
  getAppointments,
} = require("../controllers/appointmentController");

const router = express.Router();

// Create appointment
router.post("/", createAppointment);

// Get all appointments
router.get("/", getAppointments);

module.exports = router;