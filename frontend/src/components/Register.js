import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { api } from "../api/api";
import { User, Mail, Phone, Lock } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.register(formData);
      login(data.user, data.token);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)",
        padding: "2rem",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "3rem",
          maxWidth: "450px",
          width: "100%",
          boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", fontWeight: 300 }}>
          Create <span style={{ color: "#b8967d" }}>Account</span>
        </h2>
        <p style={{ color: "#666", marginBottom: "2rem" }}>Join OneStopSalon today</p>

        {/* Name */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>
            <User size={16} style={{ display: "inline", marginRight: "0.5rem" }} />
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="John Doe"
            style={{
              width: "100%",
              padding: "0.8rem",
              border: "2px solid #e8e8e8",
              borderRadius: "10px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>
            <Mail size={16} style={{ display: "inline", marginRight: "0.5rem" }} />
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="you@email.com"
            style={{
              width: "100%",
              padding: "0.8rem",
              border: "2px solid #e8e8e8",
              borderRadius: "10px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Phone */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>
            <Phone size={16} style={{ display: "inline", marginRight: "0.5rem" }} />
            Phone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            placeholder="(123) 456-7890"
            style={{
              width: "100%",
              padding: "0.8rem",
              border: "2px solid #e8e8e8",
              borderRadius: "10px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "2rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>
            <Lock size={16} style={{ display: "inline", marginRight: "0.5rem" }} />
            Password
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            placeholder="Create password"
            style={{
              width: "100%",
              padding: "0.8rem",
              border: "2px solid #e8e8e8",
              borderRadius: "10px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            background: "#2d2424",
            color: "white",
            padding: "1rem 2rem",
            borderRadius: "30px",
            border: "none",
            fontSize: "1rem",
            letterSpacing: "1px",
            cursor: "pointer",
            marginBottom: "1rem",
          }}
        >
          REGISTER
        </button>

        <p style={{ textAlign: "center", color: "#666" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#b8967d", textDecoration: "none" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
