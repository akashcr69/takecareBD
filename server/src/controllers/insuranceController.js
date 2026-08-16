const InsuranceApplication = require("../models/InsuranceApplication");

// Create insurance application
const createInsuranceApplication = async (req, res) => {
  try {
    const {
      userId,
      fullName,
      email,
      phone,
      nid,
      dob,
      gender,
      maritalStatus,
      address,
      city,
      state,
      zip,
      country,
      policyType,
      coverageStart,
      familyMembers,
      height,
      weight,
      bloodType,
      medicalHistory,
      currentMedications,
      allergies,
      smoker,
      alcohol,
      exercise,
      emergencyName,
      emergencyRelation,
      emergencyPhone,
      paymentMethod,
      paymentFrequency,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !nid ||
      !dob ||
      !gender ||
      !maritalStatus ||
      !address ||
      !city ||
      !state ||
      !zip ||
      !country ||
      !policyType ||
      !coverageStart ||
      !height ||
      !weight ||
      !bloodType ||
      !smoker ||
      !alcohol ||
      !exercise ||
      !emergencyName ||
      !emergencyRelation ||
      !emergencyPhone ||
      !paymentMethod ||
      !paymentFrequency
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required insurance fields",
      });
    }

    const application = await InsuranceApplication.create({
      userId: userId || null,

      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      nid: nid.trim(),
      dob,
      gender,
      maritalStatus,

      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      zip: zip.trim(),
      country,

      policyType,
      coverageStart,

      familyMembers: Array.isArray(familyMembers)
        ? familyMembers
        : [],

      height: Number(height),
      weight: Number(weight),
      bloodType,

      medicalHistory: medicalHistory
        ? medicalHistory.trim()
        : "",

      currentMedications: currentMedications
        ? currentMedications.trim()
        : "",

      allergies: allergies
        ? allergies.trim()
        : "",

      smoker,
      alcohol,
      exercise,

      emergencyName: emergencyName.trim(),
      emergencyRelation,
      emergencyPhone: emergencyPhone.trim(),

      paymentMethod,
      paymentFrequency,

      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Insurance application submitted successfully",
      application,
    });
  } catch (error) {
    console.error("Insurance Application Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while submitting insurance application",
    });
  }
};

// Get all insurance applications
const getInsuranceApplications = async (req, res) => {
  try {
    const applications = await InsuranceApplication.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get Insurance Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while loading insurance applications",
    });
  }
};

module.exports = {
  createInsuranceApplication,
  getInsuranceApplications,
};