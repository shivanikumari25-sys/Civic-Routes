
import { useState } from "react";
import "./AdminSettings.css";

function AdminSettings() {
  const [activeTab, setActiveTab] = useState("general");

  const [settings, setSettings] = useState({
    siteName: "Civic Routes",
    email: "admin@civicroutes.com",
    phone: "",
    description: "Smart Civic Issue Management System",
    language: "English",
    timezone: "Asia/Kolkata",
    emailNotifications: true,
    complaintNotifications: true,
    userNotifications: true,
    weeklyReports: false,
    twoFactor: false,
    maintenanceMode: false,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePasswordChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    // Save settings locally for this browser.
    localStorage.setItem(
      "civicAdminSettings",
      JSON.stringify(settings)
    );

    setMessage("Settings saved successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage("");

    if (!passwords.currentPassword || !passwords.newPassword) {
      setPasswordMessage("Please fill all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setPasswordMessage("Password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordMessage("New passwords do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";

      const response = await fetch(`${API_URL}/auth/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(passwords),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password update failed");
      }

      setPasswordMessage("Password updated successfully!");

      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setPasswordMessage(error.message);
    }
  };

  const tabs = [
    { id: "general", icon: "⚙️", label: "General Settings" },
    { id: "profile", icon: "👤", label: "Admin Profile" },
    { id: "notifications", icon: "🔔", label: "Notifications" },
    { id: "security", icon: "🔒", label: "Security" },
    { id: "system", icon: "🖥️", label: "System Settings" },
  ];

  return (
    <div className="admin-settings-page">

      {/* Header */}
      <div className="settings-header">
        <div>
          <h1>Admin Settings</h1>
          <p>Manage your account and Civic Routes preferences.</p>
        </div>
      </div>

      {message && (
        <div className="settings-success">
          ✓ {message}
        </div>
      )}

      {/* Main Layout */}
      <div className="settings-layout">

        {/* Sidebar */}
        <div className="settings-sidebar">
          <h3>Settings Menu</h3>

          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="settings-content">

          {/* General Settings */}
          {activeTab === "general" && (
            <form onSubmit={handleSave}>
              <div className="settings-section-header">
                <h2>General Settings</h2>
                <p>Manage basic website information.</p>
              </div>

              <div className="settings-form-grid">

                <div className="settings-field">
                  <label>Website Name</label>
                  <input
                    name="siteName"
                    value={settings.siteName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Admin Email</label>
                  <input
                    type="email"
                    name="email"
                    value={settings.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Contact Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={settings.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="settings-field">
                  <label>Language</label>
                  <select
                    name="language"
                    value={settings.language}
                    onChange={handleChange}
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </div>

                <div className="settings-field full-width">
                  <label>Website Description</label>
                  <textarea
                    name="description"
                    value={settings.description}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>

                <div className="settings-field">
                  <label>Timezone</label>
                  <select
                    name="timezone"
                    value={settings.timezone}
                    onChange={handleChange}
                  >
                    <option value="Asia/Kolkata">India (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Dubai">Dubai</option>
                  </select>
                </div>

              </div>

              <button type="submit" className="settings-save-btn">
                Save Changes
              </button>
            </form>
          )}

          {/* Admin Profile */}
          {activeTab === "profile" && (
            <div>
              <div className="settings-section-header">
                <h2>Admin Profile</h2>
                <p>Your administrator account information.</p>
              </div>

              <div className="admin-profile-card">
                <div className="admin-avatar">A</div>
                <div>
                  <h3>Administrator</h3>
                  <p>System Administrator</p>
                  <span className="admin-role-badge">ADMIN</span>
                </div>
              </div>

              <form onSubmit={handleSave}>
                <div className="settings-form-grid">

                  <div className="settings-field">
                    <label>Admin Email</label>
                    <input
                      name="email"
                      type="email"
                      value={settings.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="settings-field">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      value={settings.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>

                </div>

                <button className="settings-save-btn" type="submit">
                  Update Profile
                </button>
              </form>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div>
              <div className="settings-section-header">
                <h2>Notification Preferences</h2>
                <p>Choose which notifications you want to receive.</p>
              </div>

              <div className="settings-options">

                {[
                  {
                    name: "emailNotifications",
                    title: "Email Notifications",
                    desc: "Receive important updates through email.",
                  },
                  {
                    name: "complaintNotifications",
                    title: "Complaint Notifications",
                    desc: "Get notified about new civic complaints.",
                  },
                  {
                    name: "userNotifications",
                    title: "User Notifications",
                    desc: "Receive updates about new registered users.",
                  },
                  {
                    name: "weeklyReports",
                    title: "Weekly Reports",
                    desc: "Receive weekly system performance reports.",
                  },
                ].map((item) => (
                  <div className="settings-option" key={item.name}>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>

                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name={item.name}
                        checked={settings[item.name]}
                        onChange={handleChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}

              </div>

              <button
                className="settings-save-btn"
                onClick={handleSave}
              >
                Save Preferences
              </button>
            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div>
              <div className="settings-section-header">
                <h2>Security Settings</h2>
                <p>Protect your administrator account.</p>
              </div>

              <form onSubmit={handleUpdatePassword}>
                <h3 className="security-subheading">
                  Change Password
                </h3>

                <div className="settings-form-grid">

                  <div className="settings-field full-width">
                    <label>Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwords.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                  <div className="settings-field">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                  <div className="settings-field">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwords.confirmPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                </div>

                {passwordMessage && (
                  <p className="password-message">
                    {passwordMessage}
                  </p>
                )}

                <button type="submit" className="settings-save-btn">
                  Update Password
                </button>
              </form>

              <div className="settings-option security-option">
                <div>
                  <h4>Two-Factor Authentication</h4>
                  <p>Enable additional account protection.</p>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    name="twoFactor"
                    checked={settings.twoFactor}
                    onChange={handleChange}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}

          {/* System Settings */}
          {activeTab === "system" && (
            <div>
              <div className="settings-section-header">
                <h2>System Settings</h2>
                <p>Manage application-level preferences.</p>
              </div>

              <div className="system-info-card">
                <div>
                  <span>Application Name</span>
                  <strong>Civic Routes</strong>
                </div>

                <div>
                  <span>Application Version</span>
                  <strong>1.0.0</strong>
                </div>

                <div>
                  <span>Frontend</span>
                  <strong>React + Vite</strong>
                </div>

                <div>
                  <span>Backend</span>
                  <strong>Node.js + Express</strong>
                </div>

                <div>
                  <span>Database</span>
                  <strong>MongoDB</strong>
                </div>
              </div>

              <div className="settings-option maintenance-option">
                <div>
                  <h4>Maintenance Mode</h4>
                  <p>Enable maintenance mode for the application.</p>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    name="maintenanceMode"
                    checked={settings.maintenanceMode}
                    onChange={handleChange}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <button
                className="settings-save-btn"
                onClick={handleSave}
              >
                Save System Settings
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

export default AdminSettings;
