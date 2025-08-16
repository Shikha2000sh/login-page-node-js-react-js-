import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float, Text3D, Center } from "@react-three/drei";
import { motion } from "framer-motion";
import "./login.css";

// Three.js Animated Background Component
function AnimatedBackground() {
  return (
    <div className="three-background">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Animated Stars */}
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1} 
        />
        
        {/* Floating Geometric Shapes */}
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[-3, 0, 0]}>
            <octahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial 
              color="#667eea" 
              transparent 
              opacity={0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </Float>
        
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2.5}>
          <mesh position={[3, 1, 0]}>
            <icosahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial 
              color="#764ba2" 
              transparent 
              opacity={0.7}
              metalness={0.6}
              roughness={0.4}
            />
          </mesh>
        </Float>
        
        <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.8}>
          <mesh position={[0, -2, 0]}>
            <dodecahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial 
              color="#f093fb" 
              transparent 
              opacity={0.5}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </Float>
        
        {/* Floating Text */}
        <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
          <Center position={[0, 2, 0]}>
            <Text3D
              font="/fonts/helvetiker_regular.typeface.json"
              size={0.3}
              height={0.1}
              curveSegments={12}
            >
              Welcome
              <meshStandardMaterial 
                color="#667eea" 
                transparent 
                opacity={0.8}
                metalness={0.9}
                roughness={0.1}
              />
            </Text3D>
          </Center>
        </Float>
        
        {/* Particle System */}
        <ParticleSystem />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}

// Particle System Component
function ParticleSystem() {
  const particlesRef = useRef();
  const particleCount = 100;
  
  useEffect(() => {
    if (particlesRef.current) {
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
        
        colors[i * 3] = Math.random() * 0.5 + 0.5;
        colors[i * 3 + 1] = Math.random() * 0.5 + 0.5;
        colors[i * 3 + 2] = Math.random() * 0.5 + 0.5;
      }
      
      particlesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particlesRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  }, []);
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const emailRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (emailRef.current) {
      emailRef.current.focus();
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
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
      console.log("Sending login request to:", "http://localhost:5000/login");
      console.log("Request payload:", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      });

      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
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
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Redirect to success page after 1.5 seconds
        setTimeout(() => {
          navigate("/success");
        }, 1500);
      } else {
        setMessage(data.message || "Login failed");
        setMessageType("error");
      }
    } catch (err) {
      console.error("Login error details:", err);
      setMessage("Server error. Please try again.");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <AnimatedBackground />
      
      <motion.div 
        className="login-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div 
          className="login-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div 
            className="login-header"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.h1 
              className="login-title"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Welcome Back
            </motion.h1>
            <motion.p 
              className="login-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Sign in to continue your journey
            </motion.p>
          </motion.div>

          <motion.form 
            onSubmit={handleSubmit} 
            className="login-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <motion.div 
              className="form-group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.label 
                htmlFor="email"
                className={`form-label ${focusedField === 'email' ? 'focused' : ''}`}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                Email Address
              </motion.label>
              <motion.input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                ref={emailRef}
                disabled={isLoading}
                required
                className="form-input"
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>

            <motion.div 
              className="form-group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.label 
                htmlFor="password"
                className={`form-label ${focusedField === 'password' ? 'focused' : ''}`}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 1.4 }}
              >
                Password
              </motion.label>
              <motion.input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                disabled={isLoading}
                required
                className="form-input"
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>

            <motion.button 
              type="submit" 
              className="login-button" 
              disabled={isLoading}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <span className="button-text">
                {isLoading ? "Signing In..." : "Sign In"}
              </span>
              {isLoading && (
                <motion.div 
                  className="loading-spinner"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              )}
            </motion.button>
          </motion.form>

          {message && (
            <motion.div 
              className={`message ${messageType}`}
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {message}
            </motion.div>
          )}

          <motion.div 
            className="login-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            <p>Don't have an account? 
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/signup" className="signup-link">Sign Up</Link>
              </motion.span>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;
