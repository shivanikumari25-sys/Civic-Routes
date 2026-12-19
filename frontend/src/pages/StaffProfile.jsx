
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./StaffProfile.css";

const API = "http://localhost:5000/api";

function StaffProfile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    department: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API}/users/profile`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        const user = data.user || data;

        setProfile({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
          department: user.department?.name || user.department || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API}/users/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: profile.name,
          phone: profile.phone,
          address: profile.address,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setMessage(data.message || "Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="sp-container">Loading profile...</div>;

  return (
    <div className="sp-container">
      <Link to="/staff/dashboard" className="sp-back">
        ← Back to Dashboard
      </Link>

      <div className="sp-card">
        <h1>My Staff Profile</h1>
        <p className="sp-subtitle">View and update your personal information.</p>

        {message && <div className="sp-success">{message}</div>}
        {error && <div className="sp-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={profile.email}
            disabled
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />

          <label>Department</label>
          <input
            type="text"
            value={profile.department}
            disabled
          />

          <label>Address</label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default StaffProfile;
