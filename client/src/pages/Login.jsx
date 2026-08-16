import { useState } from "react";
import "./Login.css";

const API_URL = "http://localhost:5000/api/auth";

function Login({ onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState({
    email: localStorage.getItem("rememberedEmail") || "",
    password: "",
    remember: Boolean(localStorage.getItem("rememberedEmail")),
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setLoginError(data.message || "Login failed");
        return;
      }

      if (loginData.remember) {
        localStorage.setItem("rememberedEmail", loginData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();

    setRegisterError("");

    if (registerData.password !== registerData.confirmPassword) {
      setRegisterError("Passwords do not match");
      return;
    }

    if (registerData.password.length < 6) {
      setRegisterError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: registerData.name,
          email: registerData.email,
          password: registerData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setRegisterError(data.message || "Registration failed");
        return;
      }

      alert("Registration successful");

      setLoginData((prev) => ({
        ...prev,
        email: data.user.email,
        password: "",
      }));

      setRegisterData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setActiveTab("login");
    } catch (error) {
      console.error("Register error:", error);
      setRegisterError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  const socialLogin = (provider) => {
    alert(`${provider} login will be added later.`);
  };

  const forgotPassword = (e) => {
    e.preventDefault();
    alert("Forgot password feature will be added later.");
  };

  return (
    <div className="auth-container">
      <div className="auth-image"></div>

      <div className="auth-form-container">
        <div className="auth-tabs">
          <div
            className={`auth-tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("login");
              setLoginError("");
            }}
          >
            Sign In
          </div>

          <div
            className={`auth-tab ${activeTab === "register" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("register");
              setRegisterError("");
            }}
          >
            Sign Up
          </div>
        </div>

        {activeTab === "login" && (
          <div className="form-content active">
            <div className="auth-header">
              <h2>Takecare BD</h2>
              <p>Sign in to access your healthcare dashboard</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="login-email">Email</label>

                <input
                  type="email"
                  id="login-email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>

                <input
                  type="password"
                  id="login-password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      password: e.target.value,
                    })
                  }
                  required
                />

                <div className="error-message">{loginError}</div>
              </div>

              <div className="remember-forgot">
                <div className="remember-me">
                  <input
                    type="checkbox"
                    id="remember-me"
                    checked={loginData.remember}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        remember: e.target.checked,
                      })
                    }
                  />

                  <label htmlFor="remember-me">Remember me</label>
                </div>

                <div className="forgot-password">
                  <a href="#" onClick={forgotPassword}>
                    Forgot password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                <i className="fas fa-sign-in-alt"></i>
                {loading ? "Please wait..." : "Log-In"}
              </button>

              <div className="social-login">
                <p>Or sign in with</p>

                <div className="social-icons">
                  <div
                    className="social-icon facebook"
                    onClick={() => socialLogin("Facebook")}
                  >
                    <i className="fab fa-facebook-f"></i>
                  </div>

                  <div
                    className="social-icon google"
                    onClick={() => socialLogin("Google")}
                  >
                    <i className="fab fa-google"></i>
                  </div>

                  <div
                    className="social-icon linkedin"
                    onClick={() => socialLogin("LinkedIn")}
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </div>
                </div>
              </div>
            </form>

            <div className="auth-footer">
              Don't have an account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab("register");
                  setLoginError("");
                }}
              >
                Sign Up
              </a>
            </div>
          </div>
        )}

        {activeTab === "register" && (
          <div className="form-content active">
            <div className="auth-header">
              <h2>Create Account</h2>
              <p>Join our healthcare community today</p>
            </div>

            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label htmlFor="register-username">User Name</label>

                <input
                  type="text"
                  id="register-username"
                  placeholder="Choose a username"
                  value={registerData.name}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-email">Email</label>

                <input
                  type="email"
                  id="register-email"
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-password">Password</label>

                <input
                  type="password"
                  id="register-password"
                  placeholder="Create a password"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      password: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-confirm">Confirm Password</label>

                <input
                  type="password"
                  id="register-confirm"
                  placeholder="Confirm your password"
                  value={registerData.confirmPassword}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />

                <div className="error-message">{registerError}</div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                <i className="fas fa-user-plus"></i>
                {loading ? "Please wait..." : "Register"}
              </button>

              <div className="social-login">
                <p>Or sign up with</p>

                <div className="social-icons">
                  <div
                    className="social-icon facebook"
                    onClick={() => socialLogin("Facebook")}
                  >
                    <i className="fab fa-facebook-f"></i>
                  </div>

                  <div
                    className="social-icon google"
                    onClick={() => socialLogin("Google")}
                  >
                    <i className="fab fa-google"></i>
                  </div>

                  <div
                    className="social-icon linkedin"
                    onClick={() => socialLogin("LinkedIn")}
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </div>
                </div>
              </div>
            </form>

            <div className="auth-footer">
              Already have an account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab("login");
                  setRegisterError("");
                }}
              >
                Sign In
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;