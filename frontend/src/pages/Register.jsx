
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      navigate("/citizen-dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <div className="register-container">
        <section className="register-visual">
          <Link to="/" className="register-brand">
            <span className="brand-icon">
              <MapPin size={25} />
            </span>
            <span>Civic Routes</span>
          </Link>

          <div className="visual-content">
            <span className="visual-tag">
              <ShieldCheck size={16} />
              Together for a Better City
            </span>

            <h1>
              Your City.
              <br />
              Your Voice.
              <br />
              <span>Your Impact.</span>
            </h1>

            <p>
              Join your community and help make your neighbourhood
              cleaner, safer, and better for everyone.
            </p>

            <div className="visual-points">
              <div>
                <ShieldCheck size={19} />
                <span>Report civic issues easily</span>
              </div>
              <div>
                <MapPin size={19} />
                <span>Track issues in your area</span>
              </div>
              <div>
                <User size={19} />
                <span>Make your community stronger</span>
              </div>
            </div>
          </div>

          <div className="visual-footer">
            Making communities better, one report at a time.
          </div>
        </section>

        <section className="register-form-section">
          <div className="register-form-wrapper">
            <div className="mobile-brand">
              <MapPin size={23} />
              <span>Civic Routes</span>
            </div>

            <div className="form-heading">
              <span className="form-eyebrow">GET STARTED FOR FREE</span>
              <h2>Create your account</h2>
              <p>
                Join Civic Routes and become a part of positive change.
              </p>
            </div>

            {error && (
              <div className="register-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="register-form">
              <div className="register-field">
                <label htmlFor="name">Full Name</label>
                <div className="register-input-wrapper">
                  <User size={19} />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="email">Email Address</label>
                <div className="register-input-wrapper">
                  <Mail size={19} />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="phone">Phone Number</label>
                <div className="register-input-wrapper">
                  <Phone size={19} />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="password">Password</label>
                <div className="register-input-wrapper">
                  <Lock size={19} />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="register-input-wrapper">
                  <Lock size={19} />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="register-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <p className="register-login-text">
              Already have an account?{" "}
              <Link to="/login">Login here</Link>
            </p>

            <p className="register-terms">
              By creating an account, you agree to use Civic Routes
              responsibly and respectfully.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;
