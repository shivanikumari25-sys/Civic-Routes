
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../services/api";
import "./Login.css";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isForgotPassword) {
        const response = await api.post(
          "/auth/forgot-password",
          { email: formData.email }
        );

        setMessage(
          response.data.message ||
          "Password reset instructions have been sent to your email."
        );

        return;
      }

      const endpoint = isSignup
        ? "/auth/register"
        : "/auth/login";

      const payload = isSignup
        ? formData
        : {
            email: formData.email,
            password: formData.password,
          };

      const response = await api.post(endpoint, payload);

      const { token, user } = response.data;

      localStorage.setItem("civic_token", token);
      localStorage.setItem(
        "civic_user",
        JSON.stringify(user)
      );

      setMessage(
        isSignup
          ? "Registration successful!"
          : "Login successful!"
      );

      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else if (user.role === "staff") {
        navigate("/staff-dashboard");
      } else {
        navigate("/citizen-dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchForm = (signup) => {
    setIsSignup(signup);
    setIsForgotPassword(false);
    setShowPassword(false);
    setMessage("");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  const openForgotPassword = () => {
    setIsForgotPassword(true);
    setIsSignup(false);
    setShowPassword(false);
    setMessage("");
  };

  return (
    <div className="auth-page">
      <div className={`auth-container ${isSignup ? "active" : ""}`}>

        {/* SIGNUP FORM */}
        <div className="form-box signup-box">
          <form onSubmit={handleSubmit}>
            <h1>Create Account</h1>

            <p className="form-subtitle">
              Join Civic Routes and help improve your city.
            </p>

            <div className="input-box">
              <span>👤</span>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <span>✉️</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box password-box">
              <span>🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button
              className="auth-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "PLEASE WAIT..." : "SIGN UP"}
            </button>

            {message && isSignup && (
              <p className="form-message">{message}</p>
            )}

            <p className="mobile-switch">
              Already have an account?
              <span onClick={() => switchForm(false)}>
                Sign In
              </span>
            </p>
          </form>
        </div>

        {/* LOGIN / FORGOT PASSWORD */}
        <div className="form-box login-box">

          {isForgotPassword ? (
            <form onSubmit={handleSubmit}>
              <h1>Forgot Password?</h1>

              <p className="form-subtitle">
                Enter your registered email address.
                We will send you password reset instructions.
              </p>

              <div className="input-box">
                <span>📧</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your registered email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="auth-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "PLEASE WAIT..." : "SEND RESET LINK"}
              </button>

              {message && (
                <p className="form-message">{message}</p>
              )}

              <p className="mobile-switch">
                Remember your password?
                <span
                  onClick={() => {
                    setIsForgotPassword(false);
                    setMessage("");
                  }}
                >
                  Back to Login
                </span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSubmit}>
              <h1>Sign in</h1>

              <div className="input-box">
                <span>📧</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-box password-box">
                <span>🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              <div className="forgot-password">
                <span onClick={openForgotPassword}>
                  Forgot Password?
                </span>
              </div>

              <button
                className="auth-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "PLEASE WAIT..." : "LOGIN"}
              </button>

              {message && (
                <p className="form-message">{message}</p>
              )}

              <p className="social-text">
                Or sign in with social platforms
              </p>

              <div className="social-icons">
                <button type="button">G</button>
                <button type="button">f</button>
                <button type="button">♥</button>
                <button type="button">in</button>
              </div>

              <p className="mobile-switch">
                New here?
                <span onClick={() => switchForm(true)}>
                  Sign Up
                </span>
              </p>
            </form>
          )}
        </div>

        {/* TOGGLE PANEL */}
        <div className="toggle-container">
          <div className="toggle-panel">

            <div className="toggle-content login-message">
              <h2>New here?</h2>

              <p>
                Join us today and discover a world of
                possibilities. Create your account in seconds!
              </p>

              <button
                className="outline-btn"
                type="button"
                onClick={() => switchForm(true)}
              >
                SIGN UP
              </button>
            </div>

            <div className="toggle-content signup-message">
              <h2>Welcome Back!</h2>

              <p>
                Already have an account?
                Sign in and continue making your city better.
              </p>

              <button
                className="outline-btn"
                type="button"
                onClick={() => switchForm(false)}
              >
                SIGN IN
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
