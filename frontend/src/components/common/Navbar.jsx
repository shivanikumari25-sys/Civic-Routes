
import { Link, NavLink } from "react-router-dom";
import { MapPin, Menu, X, UserCircle } from "lucide-react";
import { useState } from "react";
import "./Navbar.css";

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="cr-navbar">
      <div className="cr-navbar-container">
        <Link to="/" className="cr-navbar-brand" onClick={closeMenu}>
          <MapPin size={27} />
          <span>Civic Routes</span>
        </Link>

        <button
          className="cr-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`cr-navbar-menu ${menuOpen ? "cr-menu-active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/community" onClick={closeMenu}>Community</NavLink>
          <NavLink to="/nearby-issues" onClick={closeMenu}>Nearby Issues</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          {user ? (
            <div className="cr-navbar-user">
              <Link to="/profile" onClick={closeMenu}>
                <UserCircle size={19} />
                {user.name || "My Profile"}
              </Link>

              <button
                onClick={() => {
                  closeMenu();
                  onLogout?.();
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="cr-navbar-auth">
              <Link to="/login" className="cr-login-link" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/register" className="cr-register-link" onClick={closeMenu}>
                Get Started
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
