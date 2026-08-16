const mongoose = require("mongoose");

const familyMemberSchema = new mongoose.Schema(
  {
    relation: {
      type: String,
      trim: true,
      default: "",
    },
    name: {
      type: String,
      trim: true,
      default: "",
    },
    dob: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  }
);

const insuranceApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    nid: {
      type: String,
      required: true,
      trim: true,
    },

    dob: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },

    maritalStatus: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    zip: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      default: "BD",
    },

    policyType: {
      type: String,
      enum: ["basic", "standard", "premium"],
      required: true,
    },

    coverageStart: {
      type: String,
      required: true,
    },

    familyMembers: {
      type: [familyMemberSchema],
      default: [],
    },

    height: {
      type: Number,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
    },

    bloodType: {
      type: String,
      required: true,
    },

    medicalHistory: {
      type: String,
      default: "",
      trim: true,
    },

    currentMedications: {
      type: String,
      default: "",
      trim: true,
    },

    allergies: {
      type: String,
      default: "",
      trim: true,
    },

    smoker: {
      type: String,
      required: true,
    },

    alcohol: {
      type: String,
      required: true,
    },

    exercise: {
      type: String,
      required: true,
    },

    emergencyName: {
      type: String,
      required: true,
      trim: true,
    },

    emergencyRelation: {
      type: String,
      required: true,
    },

    emergencyPhone: {
      type: String,
      required: true,
      trim: true,
    },

    paymentMethod: {
      type: String,
      required: true,
    },

    paymentFrequency: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const InsuranceApplication = mongoose.model(
  "InsuranceApplication",
  insuranceApplicationSchema
);

module.exports = InsuranceApplication;