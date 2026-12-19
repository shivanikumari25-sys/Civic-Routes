
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AssignedIssues.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AssignedIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const [filters, setFilters] = useState({
    status: "All",
    search: "",
  });

  useEffect(() => {
    fetchAssignedIssues();
  }, []);

  const fetchAssignedIssues = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/assignments/my-assignments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch assigned issues.");
      }

      const data = await response.json();

      setIssues(
        Array.isArray(data)
          ? data
          : data.assignments || data.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Get issue from assignment object
  const getIssue = (assignment) => {
    return assignment.issueId || assignment.issue || assignment;
  };

  // Update issue status
  const handleStatusUpdate = async (assignment, newStatus) => {
    const issue = getIssue(assignment);

    if (!issue?._id) return;

    try {
      setUpdatingId(assignment._id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/issues/${issue._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      await fetchAssignedIssues();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredIssues = issues.filter((assignment) => {
    const issue = getIssue(assignment);

    const status = issue.status || assignment.status || "Pending";

    const matchesStatus =
      filters.status === "All" ||
      status === filters.status;

    const searchText = filters.search.toLowerCase();

    const matchesSearch =
      (issue.title || "").toLowerCase().includes(searchText) ||
      (issue.description || "").toLowerCase().includes(searchText) ||
      (issue.location || "").toLowerCase().includes(searchText) ||
      (issue.category || "").toLowerCase().includes(searchText);

    return matchesStatus && matchesSearch;
  });

  const getCount = (status) =>
    issues.filter((assignment) => {
      const issue = getIssue(assignment);
      return (issue.status || assignment.status || "Pending") === status;
    }).length;

  const getStatusClass = (status) => {
    return (status || "Pending").toLowerCase().replace(/\s+/g, "-");
  };

  if (loading) {
    return (
      <div className="assigned-loading">
        <div className="assigned-spinner"></div>
        <p>Loading assigned issues...</p>
      </div>
    );
  }

  return (
    <div className="assigned-issues-page">

      {/* Header */}
      <div className="assigned-header">
        <div>
          <h1>Assigned Issues</h1>
          <p>
            Manage and resolve civic complaints assigned to you.
          </p>
        </div>

        <button
          className="assigned-refresh-btn"
          onClick={fetchAssignedIssues}
        >
          ↻ Refresh
        </button>
      </div>

      {error && (
        <div className="assigned-error">
          {error}
          <button onClick={() => setError("")}>✕</button>
        </div>
      )}

      {/* Statistics */}
      <div className="assigned-stats">

        <div className="assigned-stat-card">
          <div className="assigned-stat-icon purple">📋</div>
          <div>
            <p>Total Assigned</p>
            <h2>{issues.length}</h2>
          </div>
        </div>

        <div className="assigned-stat-card">
          <div className="assigned-stat-icon orange">⏳</div>
          <div>
            <p>Pending</p>
            <h2>{getCount("Pending")}</h2>
          </div>
        </div>

        <div className="assigned-stat-card">
          <div className="assigned-stat-icon blue">🔄</div>
          <div>
            <p>In Progress</p>
            <h2>{getCount("In Progress")}</h2>
          </div>
        </div>

        <div className="assigned-stat-card">
          <div className="assigned-stat-icon green">✓</div>
          <div>
            <p>Resolved</p>
            <h2>{getCount("Resolved")}</h2>
          </div>
        </div>

      </div>

      {/* Filters */}
      <div className="assigned-filters">

        <input
          type="text"
          placeholder="Search by title, category or location..."
          value={filters.search}
          onChange={(e) =>
            setFilters({
              ...filters,
              search: e.target.value,
            })
          }
        />

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({
              ...filters,
              status: e.target.value,
            })
          }
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

      </div>

      {/* Issues */}
      <div className="assigned-issues-container">

        <div className="assigned-list-header">
          <div>
            <h2>My Assigned Complaints</h2>
            <p>
              {filteredIssues.length} issues found
            </p>
          </div>
        </div>

        {filteredIssues.length > 0 ? (
          <div className="assigned-issues-grid">

            {filteredIssues.map((assignment) => {
              const issue = getIssue(assignment);

              const status =
                issue.status || assignment.status || "Pending";

              return (
                <div
                  className="assigned-issue-card"
                  key={assignment._id}
                >

                  <div className="assigned-card-top">
                    <span className="assigned-category">
                      {issue.category || "General"}
                    </span>

                    <span
                      className={`assigned-status ${getStatusClass(status)}`}
                    >
                      {status}
                    </span>
                  </div>

                  <h3>
                    {issue.title || "Untitled Complaint"}
                  </h3>

                  <p className="assigned-description">
                    {issue.description || "No description available."}
                  </p>

                  <div className="assigned-details">

                    <div>
                      <span>📍</span>
                      <p>
                        {issue.location || "Location not available"}
                      </p>
                    </div>

                    <div>
                      <span>📅</span>
                      <p>
                        {issue.createdAt
                          ? new Date(issue.createdAt).toLocaleDateString()
                          : "Date not available"}
                      </p>
                    </div>

                    <div>
                      <span>👤</span>
                      <p>
                        {issue.userId?.name ||
                          issue.reportedBy?.name ||
                          "Citizen"}
                      </p>
                    </div>

                  </div>

                  {issue.image && (
                    <img
                      src={issue.image}
                      alt="Complaint"
                      className="assigned-issue-image"
                    />
                  )}

                  <div className="assigned-card-actions">

                    <Link
                      to={`/issues/${issue._id}`}
                      className="assigned-view-btn"
                    >
                      View Details
                    </Link>

                    <select
                      value={status}
                      disabled={
                        updatingId === assignment._id ||
                        status === "Resolved"
                      }
                      onChange={(e) =>
                        handleStatusUpdate(
                          assignment,
                          e.target.value
                        )
                      }
                      className="assigned-status-select"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>

                  </div>

                  {updatingId === assignment._id && (
                    <p className="assigned-updating">
                      Updating status...
                    </p>
                  )}

                </div>
              );
            })}

          </div>
        ) : (
          <div className="assigned-empty">
            <div>📭</div>
            <h3>No Assigned Issues Found</h3>
            <p>
              There are no complaints matching your search or filter.
            </p>
            <button
              onClick={() =>
                setFilters({ status: "All", search: "" })
              }
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default AssignedIssues;
