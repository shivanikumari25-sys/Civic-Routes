
import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Phone, Lock, UserPlus } from "lucide-react";
import "./RegisterForm.css";

function RegisterForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "citizen",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const { confirmPassword, ...registrationData } = formData;

    if (onSubmit) onSubmit(registrationData);
  };

  return (
    <form className="cr-register-form" onSubmit={handleSubmit}>
      <div className="cr-register-heading">
        <h2>Create Account</h2>
        <p>Join Civic Routes and help improve your community.</p>
      </div>

      <div className="cr-register-group">
        <label>Full Name</label>
        <div className="cr-register-input">
          <User size={18} />
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>
      </div>

      <div className="cr-register-group">
        <label>Email Address</label>
        <div className="cr-register-input">
          <Mail size={18} />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>
      </div>

      <div className="cr-register-group">
        <label>Phone Number</label>
        <div className="cr-register-input">
          <Phone size={18} />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />
        </div>
      </div>

      <div className="cr-register-group">
        <label>Account Type</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="citizen">Citizen</option>
          <option value="staff">Staff</option>
        </select>
      </div>

      <div className="cr-register-group">
        <label>Password</label>
        <div className="cr-register-input">
          <Lock size={18} />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create password"
            required
          />
        </div>
      </div>

      <div className="cr-register-group">
        <label>Confirm Password</label>
        <div className="cr-register-input">
          <Lock size={18} />
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
            required
          />
        </div>
      </div>

      {error && <p className="cr-register-error">{error}</p>}

      <button type="submit" className="cr-register-button">
        <UserPlus size={18} /> Create Account
      </button>

      <p className="cr-register-footer">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}

export default RegisterForm;
