
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import "./LoginForm.css";

function LoginForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  return (
    <form className="cr-login-form" onSubmit={handleSubmit}>
      <div className="cr-login-heading">
        <h2>Welcome Back!</h2>
        <p>Login to your Civic Routes account.</p>
      </div>

      <div className="cr-login-group">
        <label>Email Address</label>
        <div className="cr-login-input">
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

      <div className="cr-login-group">
        <label>Password</label>
        <div className="cr-login-input">
          <Lock size={18} />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>
      </div>

      <div className="cr-login-options">
        <Link to="/forgot-password">Forgot Password?</Link>
      </div>

      <button type="submit" className="cr-login-button">
        <LogIn size={18} /> Login
      </button>

      <p className="cr-login-footer">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </form>
  );
}

export default LoginForm;
