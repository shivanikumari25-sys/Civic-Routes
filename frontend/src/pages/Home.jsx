
import {
  Leaf,
  ArrowRight,
  Megaphone,
  ShieldCheck,
  MapPin,
  Camera,
  Clock,
  CheckCircle,
  Menu,
  X,
  Smartphone,
  Users,
  MessageSquare
} from "lucide-react";

import { useState } from "react";
import "./Home.css";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home-page">

      {/* NAVBAR */}

      <header className="navbar">
        <div className="nav-container">

          <a href="/" className="brand">
            <Leaf size={25} fill="currentColor" />
            <span>CIVIC<span className="brand-light">ROUTES</span></span>
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
          </nav>

          <a href="/login" className="nav-report-btn">
            <Megaphone size={17} />
            Report Issue
          </a>

          <a href="/login" className="nav-login">
            Login <ArrowRight size={17} />
          </a>

        </div>
      </header>


      {/* HERO SECTION */}

      <section className="hero-section" id="home">

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              <ShieldCheck size={15} />
              SMART CIVIC ISSUE MANAGEMENT
            </div>

            <h1>
              Fix Your City,
              <br />
              One Click at a Time.
            </h1>

            <p className="hero-description">
              Empowering citizens to report potholes, garbage,
              water leakage and broken streetlights instantly.
              We connect you directly to municipal authorities
              for faster resolutions.
            </p>

            <div className="hero-buttons">

              <a href="/login" className="primary-btn">
                Report an Issue
                <ArrowRight size={20} />
              </a>

              <a href="#how-it-works" className="secondary-btn">
                How it Works
              </a>

            </div>

            <a href="#features" className="download-btn">
              <Smartphone size={18} />
              Explore Platform
            </a>

            {/* STATS */}

            <div className="hero-stats">

              <div className="stat-item">
                <h3>50k+</h3>
                <p>Reports Target</p>
              </div>

              <div className="stat-item">
                <h3>24/7</h3>
                <p>Issue Reporting</p>
              </div>

              <div className="stat-item">
                <h3>100%</h3>
                <p>Transparency</p>
              </div>

            </div>

          </div>


          {/* PHONE MOCKUP */}

          <div className="hero-visual">

            <div className="floating-card floating-top">
              <CheckCircle size={19} />
              <div>
                <strong>Issue Reported!</strong>
                <span>Successfully submitted</span>
              </div>
            </div>

            <div className="phone-frame">

              <div className="phone-notch"></div>

              <div className="phone-screen">

                <div className="phone-header">
                  <div className="phone-logo">
                    <Leaf size={18} fill="currentColor" />
                    CIVIC ROUTES
                  </div>

                  <span className="phone-user">👤</span>
                </div>

                <div className="phone-hero">
                  <h3>Fix Your City,</h3>
                  <h3>One Click at a Time.</h3>
                  <p>Make your community better.</p>
                </div>

                <div className="phone-content">

                  <h4>Report an Issue</h4>

                  <div className="phone-category-grid">

                    <div className="phone-category">
                      <span>🛣️</span>
                      <small>Pothole</small>
                    </div>

                    <div className="phone-category">
                      <span>🗑️</span>
                      <small>Garbage</small>
                    </div>

                    <div className="phone-category">
                      <span>💡</span>
                      <small>Streetlight</small>
                    </div>

                  </div>

                  <div className="phone-section-title">
                    Recent Reports
                  </div>

                  <div className="phone-report">
                    <span className="report-emoji">🛣️</span>
                    <div className="phone-report-info">
                      <strong>Pothole on Main St.</strong>
                      <small>Reported recently</small>
                    </div>
                    <span className="status-progress">Active</span>
                  </div>

                  <div className="phone-report">
                    <span className="report-emoji">🗑️</span>
                    <div className="phone-report-info">
                      <strong>Garbage Overflow</strong>
                      <small>Community report</small>
                    </div>
                    <span className="status-resolved">Done</span>
                  </div>

                  <div className="phone-report">
                    <span className="report-emoji">💡</span>
                    <div className="phone-report-info">
                      <strong>Broken Streetlight</strong>
                      <small>Under review</small>
                    </div>
                    <span className="status-progress">Active</span>
                  </div>

                </div>

                <div className="phone-bottom-nav">
                  <div>
                    <span>⌂</span>
                    <small>Home</small>
                  </div>
                  <div>
                    <span>▤</span>
                    <small>Reports</small>
                  </div>
                  <div className="phone-add">
                    <span>+</span>
                    <small>Report</small>
                  </div>
                  <div>
                    <span>♙</span>
                    <small>Profile</small>
                  </div>
                </div>

              </div>

            </div>

            <div className="floating-card floating-bottom">
              <MapPin size={20} />
              <div>
                <strong>Location Attached</strong>
                <span>Issue location identified</span>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* FEATURES */}

      <section className="features-section" id="features">

        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Make Your City Better</h2>
          <p>Everything you need to report and track civic problems.</p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <Camera />
            <h3>Easy Reporting</h3>
            <p>Report civic issues with photos and detailed descriptions.</p>
          </div>

          <div className="feature-card">
            <MapPin />
            <h3>Location Tracking</h3>
            <p>Share exact issue locations to help authorities respond.</p>
          </div>

          <div className="feature-card">
            <Clock />
            <h3>Live Status Tracking</h3>
            <p>Track your complaint from submission to resolution.</p>
          </div>

          <div className="feature-card">
            <Users />
            <h3>Community Support</h3>
            <p>Work together to highlight important civic issues.</p>
          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section className="how-section" id="how-it-works">

        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How Civic Routes Works</h2>
          <p>Three simple steps to make a real difference.</p>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div className="step-number">01</div>
            <Camera size={30} />
            <h3>Report an Issue</h3>
            <p>Upload a photo, describe the problem and add its location.</p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <MessageSquare size={30} />
            <h3>Track Progress</h3>
            <p>Authorities review and manage your submitted complaint.</p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <CheckCircle size={30} />
            <h3>Get it Resolved</h3>
            <p>Follow updates and see when your civic issue is resolved.</p>
          </div>

        </div>

      </section>


      {/* ABOUT */}

      <section className="about-section" id="about">
        <div>
          <span>ABOUT CIVIC ROUTES</span>
          <h2>Building Better Cities Together.</h2>
          <p>
            Civic Routes connects citizens with municipal authorities
            through a transparent digital issue management platform.
            Our mission is to make civic reporting simple, accessible
            and accountable.
          </p>
          <a href="/login" className="primary-btn">
            Join Civic Routes <ArrowRight size={18} />
          </a>
        </div>

        <div className="about-icon">
          <Leaf size={100} />
        </div>
      </section>


      {/* FOOTER */}

      <footer className="footer" id="contact">

        <div className="footer-content">

          <div className="brand footer-brand">
            <Leaf size={25} />
            <span>CIVIC<span className="brand-light">ROUTES</span></span>
          </div>

          <p>Better cities start with better communities.</p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="mailto:contact@civicroutes.example">Contact</a>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Civic Routes. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;
