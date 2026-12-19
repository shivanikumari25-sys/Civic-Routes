
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send reset link.");
      }

      setMessage(
        data.message ||
          "If your email is registered, you will receive password reset instructions."
      );
      setEmail("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-container">
        <div className="forgot-left">
          <div className="forgot-brand">
            <span className="forgot-brand-icon">🏙️</span>
            <span>Civic Routes</span>
          </div>

          <div className="forgot-left-content">
            <span className="forgot-tag">ACCOUNT RECOVERY</span>

            <h1>Let's get you back on track.</h1>

            <p>
              Your community needs you. Recover your account and continue
              reporting civic issues in your area.
            </p>

            <div className="forgot-feature">
              <span>✓</span>
              Secure password recovery
            </div>

            <div className="forgot-feature">
              <span>✓</span>
              Protect your account
            </div>

            <div className="forgot-feature">
              <span>✓</span>
              Stay connected with your community
            </div>
          </div>

          <div className="forgot-left-footer">
            Making communities better, one report at a time.
          </div>
        </div>

        <div className="forgot-right">
          <div className="forgot-card">
            <div className="forgot-icon">🔐</div>

            <h2>Forgot Password?</h2>

            <p className="forgot-description">
              No worries! Enter the email address associated with your account.
              We'll send you instructions to reset your password.
            </p>

            {message && (
              <div className="forgot-success" role="status">
                {message}
              </div>
            )}

            {error && (
              <div className="forgot-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <label htmlFor="forgot-email">Email Address</label>

              <input
                id="forgot-email"
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Reset Link"}
                {!loading && <span> →</span>}
              </button>
            </form>

            <div className="forgot-back">
              <Link to="/login">
                <span>←</span> Back to Login
              </Link>
            </div>

            <div className="forgot-help">
              Still having trouble? <Link to="/contact">Contact Support</Link>
            </div>
          </div>

          <p className="forgot-copyright">
            © {new Date().getFullYear()} Civic Routes. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
