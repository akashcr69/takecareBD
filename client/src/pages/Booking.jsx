import { useState } from "react";
import "./Booking.css";

const API_URL = "http://localhost:5000/api/appointments";

const doctors = [
  {
    name: "Dr. Prasanta K Chanda",
    specialty: "Cardiologist (Heart) / Cardiovascular Surgery",
    image:
      "https://cloud.heliumdoc.com/profilepic/prasanta-k-chanda/140/140/95",
  },
  {
    name: "Dr. Sudhakar Chandran Bose",
    specialty: "General Surgeon",
    image:
      "https://cloud.heliumdoc.com/profilepic/sudhakar-chandran-bose/140/140/95",
  },
  {
    name: "Dr. Nargis Fatema",
    specialty: "Obstetrician and Gynecologist (Women)",
    image:
      "https://cloud.heliumdoc.com/profilepic/nargis-fatema/140/140/95",
  },
];

const timeSlots = [
  { value: "09:00", label: "09:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM", unavailable: true },
  { value: "14:00", label: "02:00 PM" },
  { value: "15:00", label: "03:00 PM" },
  { value: "16:00", label: "04:00 PM" },
];

const services = {
  consultation: "General Consultation",
  checkup: "Regular Checkup",
  followup: "Follow-up Visit",
  emergency: "Emergency Visit",
  vaccination: "Vaccination",
  labtest: "Lab Test",
};

function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Booking({ user, onBackHome }) {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [appointment, setAppointment] = useState(null);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    service: "",
    doctor: "",
    date: "",
    time: "",
    notes: "",
    terms: false,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        alert("Please fill in all required fields");
        return;
      }
    }

    if (step === 2) {
      if (
        !formData.service ||
        !formData.doctor ||
        !formData.date ||
        !formData.time
      ) {
        alert("Please fill in all required fields");
        return;
      }
    }

    setStep((prev) => prev + 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "";

    const date = new Date(`${dateValue}T00:00:00`);

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;

    return `${hour12}:${minutes} ${ampm}`;
  };

  const selectedDoctor = doctors.find(
    (doctor) => doctor.name === formData.doctor
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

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
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          doctor: formData.doctor,
          date: formData.date,
          time: formData.time,
          notes: formData.notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(
          data.message || "Appointment booking failed"
        );
        return;
      }

      setAppointment(data.appointment);
      setConfirmed(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error("Appointment error:", error);

      setSubmitError(
        "Cannot connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-container">
        {!confirmed ? (
          <>
            <div className="booking-header">
              <h1>Book Your Appointment</h1>
              <p>
                Complete the following steps to schedule your visit
              </p>
            </div>

            <div className="progress-steps">
              {[1, 2, 3].map((stepNumber) => (
                <div
                  key={stepNumber}
                  className={`step ${
                    step === stepNumber ? "active" : ""
                  } ${
                    step > stepNumber ? "completed" : ""
                  }`}
                >
                  <div className="step-number">
                    {step > stepNumber ? (
                      <i className="fas fa-check"></i>
                    ) : (
                      stepNumber
                    )}
                  </div>

                  <div className="step-label">
                    {stepNumber === 1 && "Personal Info"}
                    {stepNumber === 2 && "Appointment"}
                    {stepNumber === 3 && "Confirmation"}
                  </div>
                </div>
              ))}
            </div>

            <form
              className="booking-form"
              onSubmit={handleSubmit}
            >
              {step === 1 && (
                <div className="form-section active">
                  <div className="form-group">
                    <label htmlFor="booking-name">
                      Full Name
                    </label>

                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="booking-name"
                        value={formData.name}
                        onChange={(e) =>
                          updateField("name", e.target.value)
                        }
                        placeholder="Akash Chandra Ray"
                        required
                      />

                      <i className="fas fa-user input-icon"></i>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-email">
                      Email Address
                    </label>

                    <div className="input-wrapper">
                      <input
                        type="email"
                        id="booking-email"
                        value={formData.email}
                        onChange={(e) =>
                          updateField("email", e.target.value)
                        }
                        placeholder="akash@example.com"
                        required
                      />

                      <i className="fas fa-envelope input-icon"></i>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-phone">
                      Phone Number
                    </label>

                    <div className="input-wrapper">
                      <input
                        type="tel"
                        id="booking-phone"
                        value={formData.phone}
                        onChange={(e) =>
                          updateField("phone", e.target.value)
                        }
                        placeholder="+880 1XXX-XXXXXX"
                        required
                      />

                      <i className="fas fa-phone input-icon"></i>
                    </div>
                  </div>

                  <div className="navigation-buttons">
                    <button
                      type="button"
                      className="btn-nav btn-next"
                      onClick={nextStep}
                    >
                      Continue
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="form-section active">
                  <div className="form-group">
                    <label htmlFor="booking-service">
                      Service Type
                    </label>

                    <select
                      id="booking-service"
                      value={formData.service}
                      onChange={(e) =>
                        updateField(
                          "service",
                          e.target.value
                        )
                      }
                      required
                    >
                      <option value="">
                        Select a service
                      </option>

                      <option value="consultation">
                        General Consultation
                      </option>

                      <option value="checkup">
                        Regular Checkup
                      </option>

                      <option value="followup">
                        Follow-up Visit
                      </option>

                      <option value="emergency">
                        Emergency Visit
                      </option>

                      <option value="vaccination">
                        Vaccination
                      </option>

                      <option value="labtest">
                        Lab Test
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Select Doctor</label>

                    <div className="doctor-selection">
                      {doctors.map((doctor) => (
                        <div
                          key={doctor.name}
                          className={`doctor-card ${
                            formData.doctor === doctor.name
                              ? "selected"
                              : ""
                          }`}
                          onClick={() =>
                            updateField(
                              "doctor",
                              doctor.name
                            )
                          }
                        >
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                          />

                          <h4>{doctor.name}</h4>
                          <p>{doctor.specialty}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-date">
                      Appointment Date
                    </label>

                    <div className="input-wrapper">
                      <input
                        type="date"
                        id="booking-date"
                        min={getTomorrowDate()}
                        value={formData.date}
                        onChange={(e) =>
                          updateField(
                            "date",
                            e.target.value
                          )
                        }
                        required
                      />

                      <i className="fas fa-calendar-day input-icon"></i>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Available Time Slots</label>

                    <div className="time-slots">
                      {timeSlots.map((slot) => (
                        <div
                          key={slot.value}
                          className={`time-slot ${
                            slot.unavailable
                              ? "unavailable"
                              : ""
                          } ${
                            formData.time === slot.value
                              ? "selected"
                              : ""
                          }`}
                          onClick={() => {
                            if (!slot.unavailable) {
                              updateField(
                                "time",
                                slot.value
                              );
                            }
                          }}
                        >
                          {slot.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="booking-notes">
                      Additional Notes (Optional)
                    </label>

                    <textarea
                      id="booking-notes"
                      value={formData.notes}
                      onChange={(e) =>
                        updateField(
                          "notes",
                          e.target.value
                        )
                      }
                      placeholder="Any special requirements or notes for the doctor..."
                    ></textarea>
                  </div>

                  <div className="navigation-buttons">
                    <button
                      type="button"
                      className="btn-nav btn-prev"
                      onClick={prevStep}
                    >
                      <i className="fas fa-arrow-left"></i>
                      Back
                    </button>

                    <button
                      type="button"
                      className="btn-nav btn-next"
                      onClick={nextStep}
                    >
                      Continue
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form-section active">
                  <h3 className="review-title">
                    Review Your Appointment
                  </h3>

                  <div className="appointment-details">
                    <p>
                      <strong>Name:</strong>
                      <span>{formData.name}</span>
                    </p>

                    <p>
                      <strong>Email:</strong>
                      <span>{formData.email}</span>
                    </p>

                    <p>
                      <strong>Phone:</strong>
                      <span>{formData.phone}</span>
                    </p>

                    <p>
                      <strong>Service:</strong>
                      <span>
                        {services[formData.service]}
                      </span>
                    </p>

                    <p>
                      <strong>Doctor:</strong>
                      <span>
                        {selectedDoctor?.name}

                        {selectedDoctor?.specialty &&
                          ` (${selectedDoctor.specialty})`}
                      </span>
                    </p>

                    <p>
                      <strong>Date:</strong>
                      <span>
                        {formatDate(formData.date)}
                      </span>
                    </p>

                    <p>
                      <strong>Time:</strong>
                      <span>
                        {formatTime(formData.time)}
                      </span>
                    </p>

                    {formData.notes && (
                      <p>
                        <strong>Notes:</strong>
                        <span>{formData.notes}</span>
                      </p>
                    )}
                  </div>

                  <div className="form-group full-width terms-group">
                    <div className="terms-wrapper">
                      <input
                        type="checkbox"
                        id="booking-terms"
                        checked={formData.terms}
                        onChange={(e) =>
                          updateField(
                            "terms",
                            e.target.checked
                          )
                        }
                      />

                      <label htmlFor="booking-terms">
                        I agree to the{" "}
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

                  {submitError && (
                    <div
                      style={{
                        color: "#E04F67",
                        marginBottom: "15px",
                        textAlign: "center",
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="navigation-buttons">
                    <button
                      type="button"
                      className="btn-nav btn-prev"
                      onClick={prevStep}
                      disabled={loading}
                    >
                      <i className="fas fa-arrow-left"></i>
                      Back
                    </button>

                    <button
                      type="submit"
                      className="btn-submit"
                      disabled={loading}
                    >
                      <i className="fas fa-calendar-check"></i>

                      {loading
                        ? "Booking..."
                        : "Confirm Appointment"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </>
        ) : (
          <div className="confirmation active">
            <div className="confirmation-icon">
              <i className="fas fa-check-circle"></i>
            </div>

            <h2>Appointment Confirmed!</h2>

            <p>
              Your appointment has been successfully saved.
            </p>

            <div className="appointment-details">
              <p>
                <strong>Name:</strong>
                <span>{formData.name}</span>
              </p>

              <p>
                <strong>Email:</strong>
                <span>{formData.email}</span>
              </p>

              <p>
                <strong>Service:</strong>
                <span>
                  {services[formData.service]}
                </span>
              </p>

              <p>
                <strong>Doctor:</strong>
                <span>{formData.doctor}</span>
              </p>

              <p>
                <strong>Date:</strong>
                <span>
                  {formatDate(formData.date)}
                </span>
              </p>

              <p>
                <strong>Time:</strong>
                <span>
                  {formatTime(formData.time)}
                </span>
              </p>

              {appointment?._id && (
                <p>
                  <strong>Booking ID:</strong>
                  <span>{appointment._id}</span>
                </p>
              )}

              <p>
                <strong>Status:</strong>
                <span>
                  {appointment?.status || "pending"}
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

export default Booking;