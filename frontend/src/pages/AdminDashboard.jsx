
import React, { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Building2,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  Search,
  Bell,
  Clock,
  RefreshCw,
  CheckCircle,
  MapPin,
  MoreVertical,
  TrendingUp,
  AlertCircle,
  Trash2,
  Lightbulb,
  Droplets,
  Construction,
  Eye,
  X
} from "lucide-react";

import "./AdminDashboard.css";

const complaints = [
  {
    id: "CR001",
    citizen: "Rahul Kumar",
    category: "Potholes",
    location: "Main Road, Patna",
    date: "06 Dec 2026",
    status: "Pending"
  },
  {
    id: "CR002",
    citizen: "Priya Kumari",
    category: "Garbage",
    location: "Kankarbagh, Patna",
    date: "06 Dec 2026",
    status: "In Progress"
  },
  {
    id: "CR003",
    citizen: "Amit Kumar",
    category: "Water Leakage",
    location: "Boring Road, Patna",
    date: "05 Dec 2026",
    status: "Resolved"
  },
  {
    id: "CR004",
    citizen: "Neha Singh",
    category: "Streetlights",
    location: "Rajendra Nagar",
    date: "05 Dec 2026",
    status: "Pending"
  }
];

const categories = [
  { name: "Potholes", value: 78, icon: Construction },
  { name: "Garbage", value: 65, icon: Trash2 },
  { name: "Water Leakage", value: 45, icon: Droplets },
  { name: "Streetlights", value: 32, icon: Lightbulb }
];

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Complaints", icon: ClipboardList },
  { name: "Citizens", icon: Users },
  { name: "Departments", icon: Building2 },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings }
];

function AdminDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedIssue, setSelectedIssue] = useState(null);

  const filteredComplaints = complaints.filter((issue) => {
    const matchesSearch =
      issue.citizen.toLowerCase().includes(search.toLowerCase()) ||
      issue.category.toLowerCase().includes(search.toLowerCase()) ||
      issue.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || issue.status === filter;

    return matchesSearch && matchesFilter;
  });

  const stats = [
    {
      title: "Total Complaints",
      value: "248",
      change: "+12.5%",
      icon: ClipboardList,
      color: "blue"
    },
    {
      title: "Pending Issues",
      value: "64",
      change: "+8.2%",
      icon: Clock,
      color: "orange"
    },
    {
      title: "In Progress",
      value: "82",
      change: "+5.4%",
      icon: RefreshCw,
      color: "purple"
    },
    {
      title: "Resolved Issues",
      value: "102",
      change: "+18.6%",
      icon: CheckCircle,
      color: "green"
    }
  ];

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${menuOpen ? "show" : ""}`}>

        <div className="admin-brand">
          <div className="brand-icon">🍃</div>
          <h2>CIVIC<span>ROUTES</span></h2>
          <button
            className="close-sidebar"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  activeMenu === item.name ? "menu-item active" : "menu-item"
                }
                onClick={() => {
                  setActiveMenu(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <AlertCircle size={23} />
            <div>
              <strong>Need Help?</strong>
              <p>Contact support team</p>
            </div>
          </div>

          <button className="menu-item logout">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* TOPBAR */}

        <header className="admin-topbar">

          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu />
            </button>

            <div>
              <h2>{activeMenu}</h2>
              <p>Welcome back, Admin!</p>
            </div>
          </div>

          <div className="topbar-right">

            <div className="admin-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search complaints..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button className="notification-btn">
              <Bell size={21} />
              <span>3</span>
            </button>

            <div className="admin-profile">
              <div className="profile-avatar">A</div>
              <div>
                <strong>Admin User</strong>
                <small>Administrator</small>
              </div>
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}

        <div className="dashboard-content">

          <div className="dashboard-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Monitor and manage all civic complaints.</p>
            </div>

            <span className="dashboard-date">
              <Clock size={15} />
              December 06, 2026
            </span>
          </div>

          {/* STATISTICS */}

          <section className="stats-grid">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                    <MoreVertical size={20} className="stat-more" />
                  </div>

                  <p>{stat.title}</p>

                  <div className="stat-bottom">
                    <h2>{stat.value}</h2>
                    <span className="stat-change">
                      <TrendingUp size={13} />
                      {stat.change}
                    </span>
                  </div>

                  <small>Compared to last month</small>
                </div>
              );
            })}

          </section>

          {/* ANALYTICS */}

          <section className="analytics-card">

            <div className="card-heading">
              <div>
                <h3>Complaints Analytics</h3>
                <p>Overview of reported civic issues</p>
              </div>

              <select defaultValue="7 days">
                <option>7 days</option>
                <option>30 days</option>
                <option>90 days</option>
              </select>
            </div>

            <div className="chart-legend">
              <span><i className="legend-pending"></i> Pending</span>
              <span><i className="legend-progress"></i> In Progress</span>
              <span><i className="legend-resolved"></i> Resolved</span>
            </div>

            <div className="chart-container">
              <svg
                viewBox="0 0 800 260"
                preserveAspectRatio="none"
                role="img"
                aria-label="Illustrative complaints analytics chart"
              >
                {[40, 90, 140, 190, 240].map((y) => (
                  <line
                    key={y}
                    x1="45"
                    y1={y}
                    x2="790"
                    y2={y}
                    stroke="#edf0ed"
                    strokeWidth="1"
                  />
                ))}

                <polyline
                  points="45,190 150,130 255,155 360,75 465,105 570,65 675,120 790,35"
                  fill="none"
                  stroke="#e8a928"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <polyline
                  points="45,215 150,175 255,185 360,125 465,145 570,105 675,165 790,90"
                  fill="none"
                  stroke="#138453"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <polyline
                  points="45,235 150,205 255,215 360,180 465,195 570,155 675,190 790,145"
                  fill="none"
                  stroke="#3789dc"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                  <text
                    key={day}
                    x={45 + i * 124}
                    y="258"
                    fill="#818981"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    {day}
                  </text>
                ))}
              </svg>
            </div>

          </section>

          {/* LOWER SECTION */}

          <section className="dashboard-bottom">

            {/* RECENT COMPLAINTS */}

            <div className="recent-card">

              <div className="card-heading">
                <div>
                  <h3>Recent Complaints</h3>
                  <p>Latest citizen reports</p>
                </div>

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option>All</option>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>

              <div className="table-wrapper">
                <table className="complaints-table">
                  <thead>
                    <tr>
                      <th>ID / Citizen</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredComplaints.map((issue) => (
                      <tr key={issue.id}>
                        <td>
                          <strong>{issue.id}</strong>
                          <small>{issue.citizen}</small>
                        </td>

                        <td>{issue.category}</td>

                        <td>
                          <MapPin size={13} />
                          {issue.location}
                        </td>

                        <td>
                          <span className={`status-badge ${issue.status.toLowerCase().replace(" ", "-")}`}>
                            {issue.status}
                          </span>
                        </td>

                        <td>
                          <button
                            className="view-btn"
                            onClick={() => setSelectedIssue(issue)}
                          >
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredComplaints.length === 0 && (
                  <p className="empty-message">No complaints found.</p>
                )}
              </div>

            </div>

            {/* CATEGORY REPORT */}

            <div className="category-card">

              <div className="card-heading">
                <div>
                  <h3>Issues by Category</h3>
                  <p>Category-wise distribution</p>
                </div>
                <MoreVertical size={20} />
              </div>

              <div className="category-list">
                {categories.map((category) => {
                  const Icon = category.icon;

                  return (
                    <div className="category-item" key={category.name}>
                      <div className="category-info">
                        <div className="category-icon">
                          <Icon size={18} />
                        </div>
                        <strong>{category.name}</strong>
                        <span>{category.value}%</span>
                      </div>

                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${category.value}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </section>

          <footer className="dashboard-footer">
            © 2026 Civic Routes. Smart Cities, Better Communities.
          </footer>

        </div>

      </main>

      {/* ISSUE DETAILS */}

      {selectedIssue && (
        <div className="issue-modal-overlay" onClick={() => setSelectedIssue(null)}>
          <div className="issue-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedIssue(null)}
            >
              <X />
            </button>

            <h2>Complaint Details</h2>
            <p><strong>ID:</strong> {selectedIssue.id}</p>
            <p><strong>Citizen:</strong> {selectedIssue.citizen}</p>
            <p><strong>Category:</strong> {selectedIssue.category}</p>
            <p><strong>Location:</strong> {selectedIssue.location}</p>
            <p><strong>Date:</strong> {selectedIssue.date}</p>
            <p><strong>Status:</strong> {selectedIssue.status}</p>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
