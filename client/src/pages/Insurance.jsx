import { useState } from "react";
import "./Insurance.css";

const API_URL = "http://localhost:5000/api/insurance";

const policies = [
  {
    id: "basic",
    icon: "fas fa-shield-alt",
    title: "Basic Health Plan",
    description: "Inpatient care, emergency services",
    price: "৳3,500/month",
  },
  {
    id: "standard",
    icon: "fas fa-shield-virus",
    title: "Standard Health Plan",
    description: "Includes outpatient, diagnostics",
    price: "৳6,000/month",
  },
  {
    id: "premium",
    icon: "fas fa-star",
    title: "Premium Health Plan",
    description: "Full coverage with dental/vision",
    price: "৳9,500/month",
  },
];

function Insurance({ user, onBackHome }) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [application, setApplication] = useState(null);

  const [familyMembers, setFamilyMembers] = useState([
    {
      relation: "",
      name: "",
      dob: "",
    },
  ]);

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",

    nid: "",
    dob: "",
    gender: "",
    maritalStatus: "",

    address: "",
    city: "",
    state: "",
    zip: "",
    country: "BD",

    coverageStart: "",

    height: "",
    weight: "",
    bloodType: "",

    medicalHistory: "",
    currentMedications: "",
    allergies: "",

    smoker: "",
    alcohol: "",
    exercise: "",

    emergencyName: "",
    emergencyRelation: "",
    emergencyPhone: "",

    paymentMethod: "",
    paymentFrequency: "",

    terms: false,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const selectPolicy = (policyId) => {
    setSelectedPolicy(policyId);
  };

  const addFamilyMember = () => {
    setFamilyMembers((prev) => [
      ...prev,
      {
        relation: "",
        name: "",
        dob: "",
      },
    ]);
  };

  const updateFamilyMember = (index, field, value) => {
    setFamilyMembers((prev) =>
      prev.map((member, memberIndex) =>
        memberIndex === index
          ? {
              ...member,
              [field]: value,
            }
          : member
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPolicy) {
      alert("Please select a health plan");
      return;
    }

    if (!formData.terms) {
      alert("Please agree to the terms and conditions");
      return;
    }

    setLoading(true);
    setSubmitError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          userId: user?.id || null,

          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,

          nid: formData.nid,
          dob: formData.dob,
          gender: formData.gender,
          maritalStatus: formData.maritalStatus,

          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
          country: formData.country,

          policyType: selectedPolicy,
          coverageStart: formData.coverageStart,

          familyMembers,

          height: formData.height,
          weight: formData.weight,
          bloodType: formData.bloodType,

          medicalHistory: formData.medicalHistory,
          currentMedications: formData.currentMedications,
          allergies: formData.allergies,

          smoker: formData.smoker,
          alcohol: formData.alcohol,
          exercise: formData.exercise,

          emergencyName: formData.emergencyName,
          emergencyRelation: formData.emergencyRelation,
          emergencyPhone: formData.emergencyPhone,

          paymentMethod: formData.paymentMethod,
          paymentFrequency: formData.paymentFrequency,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(
          data.message ||
            "Insurance application submission failed"
        );
        return;
      }

      setApplication(data.application);
      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error(
        "Insurance application error:",
        error
      );

      setSubmitError(
        "Cannot connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedPolicyDetails = policies.find(
    (policy) => policy.id === selectedPolicy
  );

  return (
    <div className="insurance-page">
      <div className="insurance-container">
        {!submitted ? (
          <>
            <div className="insurance-header">
              <h1>
                Health Insurance Policy Application
              </h1>

              <p>
                Complete this form to apply for
                comprehensive health coverage with
                WellnessHealthcare BD
              </p>
            </div>

            <form
              className="insurance-form"
              onSubmit={handleSubmit}
            >
              {/* Personal Information */}

              <h3 className="section-title">
                Personal Information
              </h3>

              <div className="form-group">
                <label htmlFor="fullName">
                  Full Name
                </label>

                <div className="input-wrapper">
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) =>
                      updateField(
                        "fullName",
                        e.target.value
                      )
                    }
                    placeholder="akash chandra ray"
                    required
                  />

                  <i className="fas fa-user input-icon"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="insurance-email">
                  Email Address
                </label>

                <div className="input-wrapper">
                  <input
                    type="email"
                    id="insurance-email"
                    value={formData.email}
                    onChange={(e) =>
                      updateField(
                        "email",
                        e.target.value
                      )
                    }
                    placeholder="akash@example.com"
                    required
                  />

                  <i className="fas fa-envelope input-icon"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="insurance-phone">
                  Phone Number
                </label>

                <div className="input-wrapper">
                  <input
                    type="tel"
                    id="insurance-phone"
                    value={formData.phone}
                    onChange={(e) =>
                      updateField(
                        "phone",
                        e.target.value
                      )
                    }
                    placeholder="+880 1XXX-XXXXXX"
                    required
                  />

                  <i className="fas fa-phone input-icon"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="nid">
                  National ID Number
                </label>

                <div className="input-wrapper">
                  <input
                    type="text"
                    id="nid"
                    value={formData.nid}
                    onChange={(e) =>
                      updateField(
                        "nid",
                        e.target.value
                      )
                    }
                    placeholder="Enter your NID"
                    required
                  />

                  <i className="fas fa-id-card input-icon"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="dob">
                  Date of Birth
                </label>

                <div className="input-wrapper">
                  <input
                    type="date"
                    id="dob"
                    value={formData.dob}
                    onChange={(e) =>
                      updateField(
                        "dob",
                        e.target.value
                      )
                    }
                    required
                  />

                  <i className="fas fa-calendar-day input-icon"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="gender">
                  Gender
                </label>

                <select
                  id="gender"
                  value={formData.gender}
                  onChange={(e) =>
                    updateField(
                      "gender",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option value="male">
                    Male
                  </option>

                  <option value="female">
                    Female
                  </option>

                  <option value="other">
                    Other
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="maritalStatus">
                  Marital Status
                </label>

                <select
                  id="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={(e) =>
                    updateField(
                      "maritalStatus",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select Status
                  </option>

                  <option value="single">
                    Single
                  </option>

                  <option value="married">
                    Married
                  </option>

                  <option value="divorced">
                    Divorced
                  </option>

                  <option value="widowed">
                    Widowed
                  </option>
                </select>
              </div>

              {/* Address Information */}

              <h3 className="section-title">
                Address Information
              </h3>

              <div className="form-group full-width">
                <label htmlFor="address">
                  Street Address
                </label>

                <input
                  type="text"
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    updateField(
                      "address",
                      e.target.value
                    )
                  }
                  placeholder="Daffodil smart city, Dhaka"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">
                  City
                </label>

                <input
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={(e) =>
                    updateField(
                      "city",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">
                  State/Province
                </label>

                <input
                  type="text"
                  id="state"
                  value={formData.state}
                  onChange={(e) =>
                    updateField(
                      "state",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="zip">
                  ZIP/Postal Code
                </label>

                <input
                  type="text"
                  id="zip"
                  value={formData.zip}
                  onChange={(e) =>
                    updateField(
                      "zip",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="country">
                  Country
                </label>

                <select
                  id="country"
                  value={formData.country}
                  onChange={(e) =>
                    updateField(
                      "country",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select Country
                  </option>

                  <option value="BD">
                    Bangladesh
                  </option>

                  <option value="US">
                    United States
                  </option>

                  <option value="UK">
                    United Kingdom
                  </option>

                  <option value="CA">
                    Canada
                  </option>

                  <option value="AU">
                    Australia
                  </option>

                  <option value="IN">
                    India
                  </option>
                </select>
              </div>

              {/* Policy Selection */}

              <h3 className="section-title">
                Policy Selection
              </h3>

              <div className="form-group full-width">
                <label>Select Health Plan</label>

                <div className="policy-type-selection">
                  {policies.map((policy) => (
                    <div
                      key={policy.id}
                      className={`policy-card ${
                        selectedPolicy === policy.id
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        selectPolicy(policy.id)
                      }
                    >
                      <i className={policy.icon}></i>

                      <h4>
                        {policy.title}
                      </h4>

                      <p>
                        {policy.description}
                      </p>

                      <div className="price">
                        {policy.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="coverageStart">
                  Coverage Start Date
                </label>

                <div className="input-wrapper">
                  <input
                    type="date"
                    id="coverageStart"
                    value={
                      formData.coverageStart
                    }
                    onChange={(e) =>
                      updateField(
                        "coverageStart",
                        e.target.value
                      )
                    }
                    required
                  />

                  <i className="fas fa-calendar-check input-icon"></i>
                </div>
              </div>

              {/* Family Members */}

              <h3 className="section-title">
                Family Members to Include
              </h3>

              <div className="family-members">
                {familyMembers.map(
                  (member, index) => (
                    <div
                      className="family-member"
                      key={index}
                    >
                      <div className="form-group">
                        <label>
                          Relationship
                        </label>

                        <select
                          value={
                            member.relation
                          }
                          onChange={(e) =>
                            updateFamilyMember(
                              index,
                              "relation",
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select
                          </option>

                          <option value="spouse">
                            Spouse
                          </option>

                          <option value="child">
                            Child
                          </option>

                          <option value="parent">
                            Parent
                          </option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>
                          Full Name
                        </label>

                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) =>
                            updateFamilyMember(
                              index,
                              "name",
                              e.target.value
                            )
                          }
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>
                          Date of Birth
                        </label>

                        <input
                          type="date"
                          value={member.dob}
                          onChange={(e) =>
                            updateFamilyMember(
                              index,
                              "dob",
                              e.target.value
                            )
                          }
                          required
                        />
                      </div>
                    </div>
                  )
                )}
              </div>

              <button
                type="button"
                className="add-member-btn"
                onClick={addFamilyMember}
              >
                <i className="fas fa-plus"></i>
                Add Family Member
              </button>

              {/* Health Information */}

              <h3 className="section-title">
                Health Information
              </h3>

              <div className="form-group">
                <label htmlFor="height">
                  Height (cm)
                </label>

                <input
                  type="number"
                  id="height"
                  min="100"
                  max="250"
                  value={formData.height}
                  onChange={(e) =>
                    updateField(
                      "height",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="weight">
                  Weight (kg)
                </label>

                <input
                  type="number"
                  id="weight"
                  min="30"
                  max="200"
                  value={formData.weight}
                  onChange={(e) =>
                    updateField(
                      "weight",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bloodType">
                  Blood Type
                </label>

                <select
                  id="bloodType"
                  value={formData.bloodType}
                  onChange={(e) =>
                    updateField(
                      "bloodType",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="A+">
                    A+
                  </option>

                  <option value="A-">
                    A-
                  </option>

                  <option value="B+">
                    B+
                  </option>

                  <option value="B-">
                    B-
                  </option>

                  <option value="AB+">
                    AB+
                  </option>

                  <option value="AB-">
                    AB-
                  </option>

                  <option value="O+">
                    O+
                  </option>

                  <option value="O-">
                    O-
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="medicalHistory">
                  Medical History
                </label>

                <textarea
                  id="medicalHistory"
                  value={
                    formData.medicalHistory
                  }
                  onChange={(e) =>
                    updateField(
                      "medicalHistory",
                      e.target.value
                    )
                  }
                  placeholder="List any pre-existing conditions, surgeries, hospitalizations, or chronic illnesses..."
                ></textarea>
              </div>

              <div className="form-group full-width">
                <label htmlFor="currentMedications">
                  Current Medications
                </label>

                <textarea
                  id="currentMedications"
                  value={
                    formData.currentMedications
                  }
                  onChange={(e) =>
                    updateField(
                      "currentMedications",
                      e.target.value
                    )
                  }
                  placeholder="List all medications you're currently taking..."
                ></textarea>
              </div>

              <div className="form-group full-width">
                <label htmlFor="allergies">
                  Allergies
                </label>

                <textarea
                  id="allergies"
                  value={formData.allergies}
                  onChange={(e) =>
                    updateField(
                      "allergies",
                      e.target.value
                    )
                  }
                  placeholder="List any known allergies (drug, food, environmental)..."
                ></textarea>
              </div>

              {/* Lifestyle Information */}

              <h3 className="section-title">
                Lifestyle Information
              </h3>

              <div className="form-group">
                <label htmlFor="smoker">
                  Do you smoke?
                </label>

                <select
                  id="smoker"
                  value={formData.smoker}
                  onChange={(e) =>
                    updateField(
                      "smoker",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="no">
                    No
                  </option>

                  <option value="occasionally">
                    Occasionally
                  </option>

                  <option value="regularly">
                    Regularly
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="alcohol">
                  Alcohol consumption?
                </label>

                <select
                  id="alcohol"
                  value={formData.alcohol}
                  onChange={(e) =>
                    updateField(
                      "alcohol",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="no">
                    No
                  </option>

                  <option value="occasionally">
                    Occasionally
                  </option>

                  <option value="regularly">
                    Regularly
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="exercise">
                  Exercise frequency?
                </label>

                <select
                  id="exercise"
                  value={formData.exercise}
                  onChange={(e) =>
                    updateField(
                      "exercise",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="none">
                    None
                  </option>

                  <option value="1-2">
                    1-2 times/week
                  </option>

                  <option value="3-4">
                    3-4 times/week
                  </option>

                  <option value="daily">
                    Daily
                  </option>
                </select>
              </div>

              {/* Emergency Contact */}

              <h3 className="section-title">
                Emergency Contact
              </h3>

              <div className="form-group">
                <label htmlFor="emergencyName">
                  Full Name
                </label>

                <input
                  type="text"
                  id="emergencyName"
                  value={
                    formData.emergencyName
                  }
                  onChange={(e) =>
                    updateField(
                      "emergencyName",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="emergencyRelation">
                  Relationship
                </label>

                <select
                  id="emergencyRelation"
                  value={
                    formData.emergencyRelation
                  }
                  onChange={(e) =>
                    updateField(
                      "emergencyRelation",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="spouse">
                    Spouse
                  </option>

                  <option value="parent">
                    Parent
                  </option>

                  <option value="child">
                    Child
                  </option>

                  <option value="sibling">
                    Sibling
                  </option>

                  <option value="friend">
                    Friend
                  </option>

                  <option value="other">
                    Other
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="emergencyPhone">
                  Phone Number
                </label>

                <input
                  type="tel"
                  id="emergencyPhone"
                  value={
                    formData.emergencyPhone
                  }
                  onChange={(e) =>
                    updateField(
                      "emergencyPhone",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              {/* Payment Information */}

              <h3 className="section-title">
                Payment Information
              </h3>

              <div className="form-group">
                <label htmlFor="paymentMethod">
                  Payment Method
                </label>

                <select
                  id="paymentMethod"
                  value={
                    formData.paymentMethod
                  }
                  onChange={(e) =>
                    updateField(
                      "paymentMethod",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="credit">
                    Credit Card
                  </option>

                  <option value="debit">
                    Debit Card
                  </option>

                  <option value="bank">
                    Bank Transfer
                  </option>

                  <option value="mobile">
                    Mobile Banking
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="paymentFrequency">
                  Payment Frequency
                </label>

                <select
                  id="paymentFrequency"
                  value={
                    formData.paymentFrequency
                  }
                  onChange={(e) =>
                    updateField(
                      "paymentFrequency",
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    Select
                  </option>

                  <option value="monthly">
                    Monthly
                  </option>

                  <option value="quarterly">
                    Quarterly
                  </option>

                  <option value="yearly">
                    Yearly
                  </option>
                </select>
              </div>

              {/* Terms */}

              <div className="form-group full-width terms-group">
                <div className="terms-wrapper">
                  <input
                    type="checkbox"
                    id="insurance-terms"
                    checked={formData.terms}
                    onChange={(e) =>
                      updateField(
                        "terms",
                        e.target.checked
                      )
                    }
                    required
                  />

                  <label htmlFor="insurance-terms">
                    I certify that all information
                    provided is accurate and agree to
                    the{" "}
                    <a
                      href="#"
                      onClick={(e) =>
                        e.preventDefault()
                      }
                    >
                      terms and conditions
                    </a>{" "}
                    and privacy policy
                  </label>
                </div>
              </div>

              {/* Error Message */}

              {submitError && (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    color: "#E04F67",
                    textAlign: "center",
                    marginTop: "5px",
                  }}
                >
                  {submitError}
                </div>
              )}

              {/* Submit */}

              <button
                type="submit"
                className="btn-submit"
                disabled={loading}
              >
                <i className="fas fa-file-signature"></i>

                {loading
                  ? "Submitting..."
                  : "Submit Application"}
              </button>
            </form>
          </>
        ) : (
          <div className="confirmation active">
            <div className="confirmation-icon">
              <i className="fas fa-check-circle"></i>
            </div>

            <h2>
              Application Submitted Successfully!
            </h2>

            <p>
              Your health insurance application has
              been saved successfully. Our team will
              review your information and contact you
              soon.
            </p>

            <div className="policy-details">
              <p>
                <strong>Applicant:</strong>
                <span>
                  {formData.fullName}
                </span>
              </p>

              <p>
                <strong>Email:</strong>
                <span>
                  {formData.email}
                </span>
              </p>

              <p>
                <strong>Policy:</strong>
                <span>
                  {selectedPolicyDetails?.title}
                </span>
              </p>

              <p>
                <strong>Price:</strong>
                <span>
                  {selectedPolicyDetails?.price}
                </span>
              </p>

              <p>
                <strong>
                  Coverage Start:
                </strong>

                <span>
                  {formData.coverageStart}
                </span>
              </p>

              <p>
                <strong>Payment:</strong>

                <span>
                  {formData.paymentFrequency}
                </span>
              </p>

              {application?._id && (
                <p>
                  <strong>
                    Application ID:
                  </strong>

                  <span>
                    {application._id}
                  </span>
                </p>
              )}

              <p>
                <strong>Status:</strong>

                <span>
                  {application?.status ||
                    "pending"}
                </span>
              </p>
            </div>

            <button
              type="button"
              className="btn-submit return-home-btn"
              onClick={onBackHome}
            >
              <i className="fas fa-home"></i>
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Insurance;