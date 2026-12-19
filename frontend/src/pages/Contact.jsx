
import { useState } from "react";
import "./Contact.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "General Inquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setSuccess(
        "Your message has been sent successfully. Thank you for contacting us!"
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        category: "General Inquiry",
        message: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div>
          <span className="contact-label">
            WE ARE HERE TO HELP
          </span>

          <h1>Get in Touch With Us</h1>

          <p>
            Have a question, suggestion or feedback?
            Our Civic Routes team is ready to help you.
          </p>
        </div>

        <div className="contact-hero-icon">
          💬
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info-grid">

        <div className="contact-info-card">
          <div className="contact-info-icon blue-icon">
            ✉️
          </div>
          <h3>Email Us</h3>
          <p>For general questions and support.</p>
          <span>support@civicroutes.com</span>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon green-icon">
            📞
          </div>
          <h3>Call Us</h3>
          <p>For assistance with your queries.</p>
          <span>Contact number coming soon</span>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon orange-icon">
            📍
          </div>
          <h3>Our Location</h3>
          <p>Connect with our civic support team.</p>
          <span>India</span>
        </div>

      </section>

      {/* Main Contact Section */}
      <section className="contact-main">

        {/* Form */}
        <div className="contact-form-container">

          <div className="contact-form-heading">
            <h2>Send Us a Message</h2>
            <p>
              Fill out the form below and we will get back to you.
            </p>
          </div>

          {success && (
            <div className="contact-success">
              ✓ {success}
            </div>
          )}

          {error && (
            <div className="contact-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="contact-form-grid">

              <div className="contact-field">
                <label htmlFor="contact-name">
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full-field">
                <label htmlFor="contact-subject">
                  Subject *
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Enter message subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full-field">
                <label htmlFor="contact-category">
                  Inquiry Category
                </label>

                <select
                  id="contact-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Complaint</option>
                  <option>Suggestion</option>
                  <option>Feedback</option>
                  <option>Account Related</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="contact-field full-field">
                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                />
              </div>

            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Sending Message..." : "Send Message →"}
            </button>

          </form>
        </div>

        {/* Sidebar */}
        <aside className="contact-sidebar">

          <div className="contact-help-card">
            <span className="help-icon">🤝</span>

            <h2>How Can We Help?</h2>

            <p>
              We believe every citizen deserves a clean,
              safe and better community.
            </p>

            <div className="help-points">
              <div>
                <span>✓</span>
                Report civic problems
              </div>

              <div>
                <span>✓</span>
                Get technical support
              </div>

              <div>
                <span>✓</span>
                Share your suggestions
              </div>

              <div>
                <span>✓</span>
                Give feedback
              </div>
            </div>
          </div>

          <div className="contact-note-card">
            <h3>Need to Report an Issue?</h3>

            <p>
              If you want to report a pothole, garbage,
              water leakage or streetlight problem,
              use our dedicated reporting page.
            </p>

            <a href="/report-issue">
              Report an Issue →
            </a>
          </div>

        </aside>

      </section>

      {/* Bottom Section */}
      <section className="contact-bottom">
        <h2>Building Better Cities Together</h2>

        <p>
          Your voice matters. Every suggestion and every
          reported problem helps improve our communities.
        </p>
      </section>

    </div>
  );
}

export default Contact;
