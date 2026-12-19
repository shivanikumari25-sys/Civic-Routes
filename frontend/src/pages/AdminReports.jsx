
import { useEffect, useState } from "react";
import "./AdminReports.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    status: "All",
    category: "All",
    search: "",
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/admin/reports`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch reports");
      }

      const data = await response.json();

      setReports(
        Array.isArray(data)
          ? data
          : data.reports || data.data || []
      );
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const filteredReports = reports.filter((report) => {
    const matchesStatus =
      filters.status === "All" ||
      report.status === filters.status;

    const matchesCategory =
      filters.category === "All" ||
      report.category === filters.category;

    const searchText = filters.search.toLowerCase();

    const matchesSearch =
      (report.title || "").toLowerCase().includes(searchText) ||
      (report.description || "").toLowerCase().includes(searchText) ||
      (report.location || "").toLowerCase().includes(searchText);

    return matchesStatus && matchesCategory && matchesSearch;
  });

  const totalReports = reports.length;

  const resolvedReports = reports.filter(
    (r) => r.status === "Resolved"
  ).length;

  const pendingReports = reports.filter(
    (r) => r.status === "Pending"
  ).length;

  const inProgressReports = reports.filter(
    (r) => r.status === "In Progress"
  ).length;

  const getPercentage = (value) => {
    if (!totalReports) return 0;
    return Math.round((value / totalReports) * 100);
  };

  const handleExport = () => {
    const headers = [
      "Title",
      "Category",
      "Location",
      "Status",
      "Created At",
    ];

    const rows = filteredReports.map((report) => [
      report.title || "",
      report.category || "",
      report.location || "",
      report.status || "",
      report.createdAt
        ? new Date(report.createdAt).toLocaleDateString()
        : "",
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "civic-routes-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="admin-reports-loading">
        <div className="reports-spinner"></div>
        <p>Loading reports...</p>
      </div>
    );
  }

  return (
    <div className="admin-reports">

      {/* Header */}
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>
            Monitor civic complaints and track department performance.
          </p>
        </div>

        <button
          className="export-btn"
          onClick={handleExport}
        >
          <span>⬇</span> Export CSV
        </button>
      </div>

      {error && (
        <div className="reports-error">
          {error}
          <button onClick={fetchReports}>Retry</button>
        </div>
      )}

      {/* Statistics */}
      <div className="reports-stats">

        <div className="report-stat-card">
          <div className="stat-icon purple">📋</div>
          <div>
            <p>Total Reports</p>
            <h2>{totalReports}</h2>
            <span>All complaints</span>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="stat-icon orange">⏳</div>
          <div>
            <p>Pending Reports</p>
            <h2>{pendingReports}</h2>
            <span>Awaiting action</span>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="stat-icon blue">🔄</div>
          <div>
            <p>In Progress</p>
            <h2>{inProgressReports}</h2>
            <span>Currently working</span>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="stat-icon green">✅</div>
          <div>
            <p>Resolved Reports</p>
            <h2>{resolvedReports}</h2>
            <span>{getPercentage(resolvedReports)}% resolved</span>
          </div>
        </div>

      </div>

      {/* Analytics */}
      <div className="reports-analytics">

        <div className="analytics-card">
          <h3>Complaint Status Overview</h3>
          <p className="analytics-subtitle">
            Current distribution of complaints
          </p>

          <div className="status-progress">

            <div className="progress-info">
              <span>Pending</span>
              <strong>{getPercentage(pendingReports)}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill pending-fill"
                style={{
                  width: `${getPercentage(pendingReports)}%`,
                }}
              ></div>
            </div>

            <div className="progress-info">
              <span>In Progress</span>
              <strong>{getPercentage(inProgressReports)}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill progress-fill-blue"
                style={{
                  width: `${getPercentage(inProgressReports)}%`,
                }}
              ></div>
            </div>

            <div className="progress-info">
              <span>Resolved</span>
              <strong>{getPercentage(resolvedReports)}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill resolved-fill"
                style={{
                  width: `${getPercentage(resolvedReports)}%`,
                }}
              ></div>
            </div>

          </div>
        </div>

        <div className="analytics-card">
          <h3>Category Overview</h3>
          <p className="analytics-subtitle">
            Reports by complaint category
          </p>

          <div className="category-list">
            {[
              "Road Damage",
              "Garbage",
              "Water Leakage",
              "Streetlight",
              "Other",
            ].map((category) => {
              const count = reports.filter(
                (r) => r.category === category
              ).length;

              return (
                <div className="category-item" key={category}>
                  <div>
                    <span>{category}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="category-progress">
                    <div
                      style={{
                        width: `${getPercentage(count)}%`,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Reports Table */}
      <div className="reports-table-card">

        <div className="table-heading">
          <div>
            <h3>All Complaint Reports</h3>
            <p>Search and filter civic complaints</p>
          </div>
        </div>

        {/* Filters */}
        <div className="reports-filters">

          <input
            type="text"
            placeholder="Search reports..."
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

          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({
                ...filters,
                category: e.target.value,
              })
            }
          >
            <option value="All">All Categories</option>
            <option value="Road Damage">Road Damage</option>
            <option value="Garbage">Garbage</option>
            <option value="Water Leakage">Water Leakage</option>
            <option value="Streetlight">Streetlight</option>
            <option value="Other">Other</option>
          </select>

        </div>

        {/* Table */}
        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Complaint</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.length > 0 ? (
                filteredReports.map((report) => (
                  <tr key={report._id}>
                    <td>
                      <strong>
                        {report.title || "Untitled Complaint"}
                      </strong>
                    </td>

                    <td>{report.category || "Other"}</td>

                    <td>{report.location || "Not specified"}</td>

                    <td>
                      <span
                        className={`report-status ${(
                          report.status || "Pending"
                        ).toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {report.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      {report.createdAt
                        ? new Date(
                            report.createdAt
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-reports">
                    No reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="reports-footer">
          Showing {filteredReports.length} of {totalReports} reports
        </div>

      </div>

    </div>
  );
}

export default AdminReports;
