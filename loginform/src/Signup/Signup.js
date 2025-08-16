import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Login/login.css";

// Enhanced Animated Background Component
function AnimatedBackground() {
  return (
    <div className="animated-background">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        {/* Additional shapes for more visual interest */}
        <div className="shape shape-6"></div>
        <div className="shape shape-7"></div>
      </div>
      <div className="gradient-overlay"></div>
      <div className="particle-effect"></div>
    </div>
  );
}

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const nameRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (nameRef.current) {
      nameRef.current.focus();
    }
    // Trigger animations after component mounts
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setMessage("Name is required");
      setMessageType("error");
      return false;
    }
    if (!formData.email.trim()) {
      setMessage("Email is required");
      setMessageType("error");
      return false;
    }
    if (!formData.password) {
      setMessage("Password is required");
      setMessageType("error");
      return false;
    }
    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      setMessageType("error");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      setMessageType("error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      console.log("Sending signup request to:", "http://localhost:5000/register-user");
      console.log("Request payload:", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      });

      const response = await fetch("http://localhost:5000/register-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password
        })
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      const data = await response.json();
      console.log("Response data:", data);

      if (response.ok) {
        setMessage(data.message);
        setMessageType("success");
        
        // Clear form
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: ""
        });
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        setMessage(data.message || "Registration failed");
        setMessageType("error");
      }
    } catch (err) {
      console.error("Signup error details:", err);
      setMessage("Server error. Please try again.");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <AnimatedBackground />
      
      <div className={`login-content ${isVisible ? 'visible' : ''}`}>
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">
              Create Account
            </h1>
            <p className="login-subtitle">
              Join us today and get started
            </p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label 
                htmlFor="name" 
                className={`form-label ${focusedField === 'name' ? 'focused' : ''}`}
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                ref={nameRef}
                disabled={isLoading}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label 
                htmlFor="email" 
                className={`form-label ${focusedField === 'email' ? 'focused' : ''}`}
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                disabled={isLoading}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label 
                htmlFor="password" 
                className={`form-label ${focusedField === 'password' ? 'focused' : ''}`}
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                disabled={isLoading}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label 
                htmlFor="confirmPassword" 
                className={`form-label ${focusedField === 'confirmPassword' ? 'focused' : ''}`}
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onFocus={() => setFocusedField('confirmPassword')}
                onBlur={() => setFocusedField(null)}
                disabled={isLoading}
                required
                className="form-input"
              />
            </div>

            <button 
              type="submit" 
              className="login-button" 
              disabled={isLoading}
            >
              <span className="button-text">
                {isLoading ? "Creating Account..." : "Sign Up"}
              </span>
              {isLoading && (
                <div className="loading-spinner"></div>
              )}
            </button>
          </form>

          {message && (
            <div className={`message ${messageType}`}>
              {message}
            </div>
          )}

          <div className="login-footer">
            <p>Already have an account? 
              <Link to="/" className="signup-link">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
