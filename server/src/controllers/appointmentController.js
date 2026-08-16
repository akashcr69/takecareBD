const Appointment = require("../models/Appointment");

// Create appointment
const createAppointment = async (req, res) => {
  try {
    const {
      userId,
      name,
      email,
      phone,
      service,
      doctor,
      date,
      time,
      notes,
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !service ||
      !doctor ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required appointment fields",
      });
    }

    const appointment = await Appointment.create({
      userId: userId || null,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      service,
      doctor,
      date,
      time,
      notes: notes ? notes.trim() : "",
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    console.error("Create Appointment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while booking appointment",
    });
  }
};

// Get all appointments
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error("Get Appointments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while loading appointments",
    });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
};