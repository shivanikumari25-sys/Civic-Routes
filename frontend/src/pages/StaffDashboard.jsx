
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./StaffDashboard.css";

const API = "http://localhost:5000/api";

function StaffDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch(`${API}/issues/assigned`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load assigned issues");
        }

        setIssues(Array.isArray(data) ? data : data.issues || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, [token]);

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title?.toLowerCase().includes(search.toLowerCase()) ||
      issue.category?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || issue.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getCount = (status) =>
    issues.filter((issue) => issue.status === status).length;

  return (
    <div className="staff-dashboard">
      <div className="staff-header">
        <div>
          <h1>Staff Dashboard</h1>
          <p>Manage and track your assigned civic complaints.</p>
        </div>

        <Link to="/staff/profile" className="staff-profile-btn">
          My Profile
        </Link>
      </div>

      <div className="staff-stats">
        <div className="staff-stat-card">
          <h3>Total Assigned</h3>
          <h2>{issues.length}</h2>
        </div>

        <div className="staff-stat-card">
          <h3>Pending</h3>
          <h2>{getCount("Pending")}</h2>
        </div>

        <div className="staff-stat-card">
          <h3>In Progress</h3>
          <h2>{getCount("In Progress")}</h2>
        </div>

        <div className="staff-stat-card">
          <h3>Resolved</h3>
          <h2>{getCount("Resolved")}</h2>
        </div>
      </div>

      <div className="staff-issues-section">
        <div className="staff-section-heading">
          <h2>Assigned Complaints</h2>
          <span>{filteredIssues.length} complaints</span>
        </div>

        <div className="staff-filters">
          <input
            type="text"
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {loading && <p className="staff-message">Loading complaints...</p>}
        {error && <p className="staff-error">{error}</p>}

        {!loading && !error && filteredIssues.length === 0 && (
          <p className="staff-message">No complaints found.</p>
        )}

        <div className="staff-issue-list">
          {filteredIssues.map((issue) => (
            <div className="staff-issue-card" key={issue._id}>
              <div>
                <h3>{issue.title || "Untitled Complaint"}</h3>
                <p>Category: {issue.category || "Not specified"}</p>
                <p>
                  Location: {issue.location?.address || issue.address || "Not available"}
                </p>
                <p>
                  Reported:{" "}
                  {issue.createdAt
                    ? new Date(issue.createdAt).toLocaleDateString()
                    : "Not available"}
                </p>

                <span className={`staff-status ${issue.status?.toLowerCase().replace(/\s+/g, "-")}`}>
                  {issue.status || "Unknown"}
                </span>
              </div>

              <Link
                to={`/staff/issues/${issue._id}`}
                className="staff-view-btn"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StaffDashboard;
