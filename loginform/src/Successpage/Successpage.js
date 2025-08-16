import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Successpage.css";

function SuccessPage() {
  const [user, setUser] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    
    if (!userData || !token) {
      navigate("/");
      return;
    }
    
    try {
      setUser(JSON.parse(userData));
      // Trigger confetti after a short delay
      setTimeout(() => setShowConfetti(true), 500);
    } catch (error) {
      console.error("Error parsing user data:", error);
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Set greeting based on time of day
    const hour = currentTime.getHours();
    if (hour < 12) {
      setGreeting("Good Morning");
    } else if (hour < 17) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }

    return () => clearInterval(timer);
  }, [currentTime]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const getRandomEmoji = () => {
    const emojis = ["🎉", "🚀", "⭐", "💫", "🎊", "🌟", "✨", "🎯", "🏆", "💎"];
    return emojis[Math.floor(Math.random() * emojis.length)];
  };

  const getRandomColor = () => {
    const colors = ["#667eea", "#764ba2", "#f093fb", "#f5576c", "#4facfe", "#00f2fe"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="success-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-shapes">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="floating-shape"
              style={{
                animationDelay: `${i * 0.5}s`,
                backgroundColor: getRandomColor(),
                left: `${Math.random() * 100}%`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      </div>

     
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                backgroundColor: getRandomColor()
              }}
            ></div>
          ))}
        </div>
      )}

      <div className="success-card">
       
        <div className="success-header">
          <div className="user-avatar">
            <span className="avatar-text">{user.name.charAt(0).toUpperCase()}</span>
          </div>
          <h1 className="welcome-title">
            {greeting}, {user.name}! {getRandomEmoji()}
          </h1>
          <p className="welcome-subtitle">Welcome to your personalized dashboard</p>
        </div>

       
        <div className="user-stats">
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-content">
              <h3>User ID</h3>
              <p>#{user.id}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div className="stat-content">
              <h3>Email</h3>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🕒</div>
            <div className="stat-content">
              <h3>Login Time</h3>
              <p>{currentTime.toLocaleTimeString()}</p>
            </div>
          </div>
        </div>

        {/* Interactive Features */}
        <div className="interactive-section">
          <div className="feature-card">
            <h3>🎨 Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn profile-btn">
                <span>👤</span>
                View Profile
              </button>
              <button className="action-btn settings-btn">
                <span>⚙️</span>
                Settings
              </button>
              <button className="action-btn help-btn">
                <span>❓</span>
                Help
              </button>
            </div>
          </div>
        </div>

        {/* Logout Section */}
        <div className="logout-section">
          <button onClick={handleLogout} className="logout-button">
            <span className="logout-icon">🚪</span>
            Sign Out
          </button>
          <p className="logout-note">You'll be redirected to the login page</p>
        </div>

        {/* Footer */}
        <div className="success-footer">
          <p>✨ Made with love for {user.name} ✨</p>
          <p className="timestamp">
            Last updated: {currentTime.toLocaleDateString()} at {currentTime.toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SuccessPage;
