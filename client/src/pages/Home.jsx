import { useState } from "react";
import "./Home.css";

function Home({
  user,
  onLogout,
  onOpenBooking,
  onOpenInsurance,
}) {
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSolutionTab, setActiveSolutionTab] = useState("clinics");

  const changePage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");

    alert(
      `Thank you, ${name}! Your message has been sent. We'll contact you at ${email} soon.`
    );

    e.currentTarget.reset();
  };

  const preventLink = (e) => {
    e.preventDefault();
  };

  return (
    <div className="home-page">
      <header>
        <div className="container">
          <nav className="navbar">
            <a
              href="#"
              className="logo"
              onClick={(e) => {
                e.preventDefault();
                changePage("home");
              }}
            >
              Takecare BD
            </a>

            <button
              className="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i
                className={`fas ${
                  mobileMenuOpen ? "fa-times" : "fa-bars"
                }`}
              ></i>
            </button>

            <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
              <li>
                <a
                  href="#"
                  className={activePage === "home" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("home");
                  }}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "features" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("features");
                  }}
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "solutions" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("solutions");
                  }}
                >
                  Solutions
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "pricing" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("pricing");
                  }}
                >
                  Pricing
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "blog" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("blog");
                  }}
                >
                  Blog
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "about" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("about");
                  }}
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className={activePage === "contact" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    changePage("contact");
                  }}
                >
                  Contact
                </a>
              </li>

              <li className="user-nav">
                <span>
                  <i className="fas fa-user"></i>{" "}
                  {user?.name || "User"}
                </span>
              </li>

              <li>
                <button
                  type="button"
                  className="logout-btn"
                  onClick={onLogout}
                >
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section
          className={`page ${activePage === "home" ? "active" : ""}`}
        >
          <section
            className="hero home-hero"
            style={{
              backgroundImage: "url('/pics/background1.jpg')",
            }}
          >
            <div className="container">
              <h1>Comprehensive Healthcare Management System</h1>

              <p>
                Streamline your healthcare operations with our all-in-one
                solution for patient management, appointments, billing, and
                more.
              </p>

              <div className="hero-buttons">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onOpenBooking}
                >
                  Get Started
                </button>

                <a
                  href="#"
                  className="btn btn-secondary"
                  onClick={preventLink}
                >
                  Request Demo
                </a>
              </div>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="section-title">
                <h2>Key Features</h2>

                <p>
                  Everything you need to manage your healthcare facility
                  efficiently
                </p>
              </div>

              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-calendar-check"></i>
                  </div>

                  <h3>Appointment Scheduling</h3>

                  <p>
                    Easy online booking and management of patient appointments
                    with automated reminders.
                  </p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-user-injured"></i>
                  </div>

                  <h3>Patient Management</h3>

                  <p>
                    Comprehensive patient records with medical history,
                    treatments, and prescriptions.
                  </p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-file-invoice-dollar"></i>
                  </div>

                  <h3>Billing & Invoicing</h3>

                  <p>
                    Automated billing system with insurance claim processing
                    and payment tracking.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="cta">
            <div className="container">
              <h2>Ready to transform your healthcare practice?</h2>

              <p>
                Join thousands of healthcare providers who trust Takecare BD
                for their practice management.
              </p>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onOpenBooking}
              >
                Start Free Trial
              </button>
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "features" ? "active" : ""}`}
        >
          <section
            className="hero page-hero"
            style={{
              backgroundImage: "url('/pics/background10.jpg')",
            }}
          >
            <div className="container">
              <h1>Powerful Features Designed for Healthcare</h1>

              <p>
                Discover how Takecare BD can streamline your operations and
                improve patient care.
              </p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="feature-detail">
                <img
                  src="/pics/background3.jpg"
                  alt="Appointment Scheduling"
                />

                <div className="feature-content">
                  <h3>Appointment Management</h3>

                  <p>
                    Our intuitive scheduling system helps you manage patient
                    appointments with ease.
                  </p>

                  <ul>
                    <li>Online booking portal for patients</li>
                    <li>Automated SMS and email reminders</li>
                    <li>Calendar synchronization</li>
                    <li>Waitlist management</li>
                    <li>Resource allocation</li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={onOpenBooking}
                  >
                    Get Appointment
                  </button>
                </div>
              </div>

              <div className="feature-detail">
                <img
                  src="/pics/background5.jpg"
                  alt="Health Insurance"
                />

                <div className="feature-content">
                  <h3>Health Insurance</h3>

                  <p>
                    Streamline your financial operations with integrated
                    billing and insurance claims processing.
                  </p>

                  <ul>
                    <li>Automated claim generation</li>
                    <li>Real-time eligibility verification</li>
                    <li>Payment processing</li>
                    <li>Financial reporting</li>
                    <li>Multi-payer support</li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={onOpenInsurance}
                  >
                    Apply Insurance
                  </button>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "solutions" ? "active" : ""}`}
        >
          <section className="hero page-hero">
            <div className="container">
              <h1>Solutions for Every Healthcare Provider</h1>

              <p>
                Customized solutions designed for different healthcare
                settings and specialties.
              </p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="solutions-tabs">
                {[
                  ["clinics", "Clinics"],
                  ["hospitals", "Hospitals"],
                  ["specialists", "Specialists"],
                  ["labs", "Diagnostic Labs"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`tab-btn ${
                      activeSolutionTab === id ? "active" : ""
                    }`}
                    onClick={() => setActiveSolutionTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeSolutionTab === "clinics" && (
                <div className="tab-content active">
                  <div className="solution-card">
                    <h3>For Primary Care Clinics</h3>

                    <p>
                      Manage daily operations efficiently while focusing on
                      patient care.
                    </p>

                    <ul>
                      <li>Streamlined patient flow management</li>
                      <li>Integrated preventive care tracking</li>
                      <li>Chronic disease management tools</li>
                      <li>Vaccination scheduling and tracking</li>
                      <li>Referral management</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeSolutionTab === "hospitals" && (
                <div className="tab-content active">
                  <div className="solution-card">
                    <h3>For Hospitals</h3>

                    <p>
                      Enterprise-level solution for hospitals and large
                      healthcare facilities.
                    </p>

                    <ul>
                      <li>Department-specific workflows</li>
                      <li>Bed management and patient tracking</li>
                      <li>Operating room scheduling</li>
                      <li>Inter-departmental communication</li>
                      <li>Enterprise reporting</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeSolutionTab === "specialists" && (
                <div className="tab-content active">
                  <div className="solution-card">
                    <h3>For Specialists</h3>

                    <p>
                      Specialty-specific solutions for various medical
                      specialties.
                    </p>

                    <ul>
                      <li>Specialty-specific templates</li>
                      <li>Procedure documentation</li>
                      <li>Referral coordination</li>
                      <li>Advanced imaging integration</li>
                      <li>Procedure scheduling</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeSolutionTab === "labs" && (
                <div className="tab-content active">
                  <div className="solution-card">
                    <h3>For Diagnostic Labs</h3>

                    <p>
                      Laboratory management integrated with healthcare
                      providers.
                    </p>

                    <ul>
                      <li>Test order management</li>
                      <li>Result reporting</li>
                      <li>Quality control tracking</li>
                      <li>Equipment maintenance logs</li>
                      <li>HL7 integration</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "pricing" ? "active" : ""}`}
        >
          <section className="hero page-hero">
            <div className="container">
              <h1>Simple, Transparent Pricing</h1>
              <p>Choose the plan that fits your practice size and needs.</p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="pricing-plans">
                <div className="pricing-card">
                  <h3>Basic</h3>
                  <p>For small practices and solo practitioners</p>

                  <div className="price">
                    ৳00.00<span>/month</span>
                  </div>

                  <ul className="pricing-features">
                    <li>Up to 5 users</li>
                    <li>Appointment scheduling</li>
                    <li>Patient records</li>
                    <li>Basic reporting</li>
                    <li>Email support</li>
                  </ul>
                </div>

                <div className="pricing-card popular">
                  <div className="popular-tag">Most Popular</div>

                  <h3>Professional</h3>
                  <p>For growing practices and clinics</p>

                  <div className="price">
                    ৳00.00<span>/month</span>
                  </div>

                  <ul className="pricing-features">
                    <li>Up to 15 users</li>
                    <li>All Basic features</li>
                    <li>Billing & insurance</li>
                    <li>Advanced reporting</li>
                    <li>Phone & email support</li>
                  </ul>
                </div>

                <div className="pricing-card">
                  <h3>Enterprise</h3>
                  <p>For hospitals and large healthcare systems</p>

                  <div className="price">Custom</div>

                  <ul className="pricing-features">
                    <li>Unlimited users</li>
                    <li>All Professional features</li>
                    <li>Multi-location support</li>
                    <li>Custom integrations</li>
                    <li>Priority support</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "blog" ? "active" : ""}`}
        >
          <section className="hero page-hero">
            <div className="container">
              <h1>Takecare BD Blog</h1>
              <p>
                Insights on healthcare technology and practice management
              </p>
            </div>
          </section>

          <section className="section-padding footer-page">
            <div className="container">
              <div className="features-grid">
                <div className="feature-card blog-card">
                  <img
                    src="/pics/background6.jpg"
                    alt="Telehealth Trends"
                  />

                  <h3>Telehealth Trends</h3>

                  <p>
                    How virtual care is changing patient expectations.
                  </p>
                </div>

                <div className="feature-card blog-card">
                  <img
                    src="/pics/background7.jpg"
                    alt="Healthcare Compliance"
                  />

                  <h3>Healthcare Compliance Checklist</h3>

                  <p>
                    Essential steps for effective healthcare management.
                  </p>
                </div>

                <div className="feature-card blog-card">
                  <img
                    src="/pics/background8.jpg"
                    alt="Practice Automation"
                  />

                  <h3>Automating Your Practice</h3>

                  <p>
                    Workflows you can automate to save time and reduce
                    errors.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "about" ? "active" : ""}`}
        >
          <section className="hero page-hero">
            <div className="container">
              <h1>About Takecare BD</h1>
              <p>Our mission to revolutionize healthcare management</p>
            </div>
          </section>

          <section className="section-padding footer-page">
            <div className="container">
              <h2>Our Story</h2>

              <p>
                Takecare BD was created with a vision to make healthcare
                administration easier so practitioners can focus on patient
                care.
              </p>

              <h2>Our Team</h2>

              <p>
                We combine healthcare knowledge, software development and
                user-friendly design.
              </p>

              <div className="features-grid about-features">
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-heartbeat"></i>
                  </div>

                  <h3>Healthcare Expertise</h3>
                  <p>Solutions designed around real healthcare needs.</p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-laptop-code"></i>
                  </div>

                  <h3>Technical Excellence</h3>
                  <p>Built using modern technologies.</p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-hand-holding-heart"></i>
                  </div>

                  <h3>Patient-Centered</h3>
                  <p>Focused on delivering better patient outcomes.</p>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section
          className={`page ${activePage === "contact" ? "active" : ""}`}
        >
          <section className="hero page-hero">
            <div className="container">
              <h1>Get in Touch</h1>
              <p>Contact us for questions, demos, or support.</p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="contact-container">
                <div className="contact-info">
                  <h3>Contact Information</h3>

                  <div className="contact-details">
                    <div className="contact-item">
                      <div className="contact-icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>

                      <div>
                        <h4>Address</h4>
                        <p>Sector 11, Uttora, Dhaka, Bangladesh</p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <div className="contact-icon">
                        <i className="fas fa-phone-alt"></i>
                      </div>

                      <div>
                        <h4>Phone</h4>
                        <p>01730715160</p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <div className="contact-icon">
                        <i className="fas fa-envelope"></i>
                      </div>

                      <div>
                        <h4>Email</h4>
                        <p>akash@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact-form">
                  <h3>Send Us a Message</h3>

                  <form onSubmit={handleContactSubmit}>
                    <div className="form-group">
                      <label htmlFor="contact-name">Your Name</label>

                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address</label>

                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-subject">Subject</label>

                      <input
                        type="text"
                        id="contact-subject"
                        name="subject"
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message">Message</label>

                      <textarea
                        id="contact-message"
                        name="message"
                        className="form-control"
                        required
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>Takecare BD</h3>

              <p>
                Comprehensive healthcare management solution for clinics,
                hospitals, and practitioners.
              </p>
            </div>

            <div className="footer-column">
              <h3>Product</h3>

              <ul>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("features");
                    }}
                  >
                    Features
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("solutions");
                    }}
                  >
                    Solutions
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("pricing");
                    }}
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Company</h3>

              <ul>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("about");
                    }}
                  >
                    About Us
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("blog");
                    }}
                  >
                    Blog
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      changePage("contact");
                    }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Account</h3>

              <ul>
                <li>
                  <span>{user?.name}</span>
                </li>

                <li>
                  <span>{user?.email}</span>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      onLogout();
                    }}
                  >
                    Logout
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="copyright">
            <p>
              © 2026 Takecare BD. All rights reserved | Akash Chandra Ray.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;