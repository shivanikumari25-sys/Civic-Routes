
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Github,
} from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="cr-footer">
      <div className="cr-footer-container">
        <div className="cr-footer-brand">
          <Link to="/" className="cr-footer-logo">
            <MapPin size={28} />
            <span>Civic Routes</span>
          </Link>

          <p>
            Building cleaner, safer and smarter communities
            through transparent civic issue management.
          </p>

          <div className="cr-footer-socials">
            <a href="https://facebook.com" aria-label="Facebook"><Facebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://github.com" aria-label="GitHub"><Github /></a>
          </div>
        </div>

        <div className="cr-footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/community">Community</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="cr-footer-links">
          <h3>Services</h3>
          <Link to="/report-issue">Report an Issue</Link>
          <Link to="/my-issues">Track Complaints</Link>
          <Link to="/nearby-issues">Nearby Issues</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="cr-footer-contact">
          <h3>Contact Us</h3>
          <p><Mail size={17} /> support@civicroutes.com</p>
          <p><Phone size={17} /> +91 9876543210</p>
          <p><MapPin size={17} /> India</p>
        </div>
      </div>

      <div className="cr-footer-bottom">
        <p>© {new Date().getFullYear()} Civic Routes. All rights reserved.</p>
        <p>Made for better communities.</p>
      </div>
    </footer>
  );
}

export default Footer;
