
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FileText,
  Clock,
  CheckCircle,
  PlusCircle,
  ArrowRight,
  MapPin,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import "../styles/citizenDashboard.css";

function CitizenDashboard() {
  const { user } = useAuth();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/issues/my-issues");
        const data = response.data.data;

        setIssues(
          Array.isArray(data) ? data : data?.issues || []
        );
      } catch (err) {
        console.error("Unable to fetch issues:", err);
        setError("Unable to load your complaints. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  const pendingIssues = issues.filter((issue) =>
    ["pending", "submitted"].includes(
      issue.status?.toLowerCase()
    )
  ).length;

  const resolvedIssues = issues.filter(
    (issue) => issue.status?.toLowerCase() === "resolved"
  ).length;

  const stats = [
    {
      title: "Total Issues",
      value: issues.length,
      icon: FileText,
      color: "blue",
      description: "All reported complaints",
    },
    {
      title: "Pending Issues",
      value: pendingIssues,
      icon: Clock,
      color: "orange",
      description: "Waiting for action",
    },
    {
      title: "Resolved Issues",
      value: resolvedIssues,
      icon: CheckCircle,
      color: "green",
      description: "Successfully resolved",
    },
  ];

  const getStatusClass = (status) => {
    const value = status?.toLowerCase();

    if (value === "resolved") return "resolved";
    if (value === "pending" || value === "submitted") {
      return "pending";
    }
    if (value === "in-progress") return "progress";

    return "default";
  };

  return (
    <main className="citizen-dashboard">
      <div className="citizen-container">

        {/* Welcome Section */}
        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-label">
              CITIZEN DASHBOARD
            </span>

            <h1>
              Welcome back,{" "}
              <span>{user?.name || "Citizen"}</span>
            </h1>

            <p>
              Track your complaints, report civic problems
              and help make your community better.
            </p>
          </div>

          <Link
            to="/report-issue"
            className="report-button"
          >
            <PlusCircle size={20} />
            <span>Report an Issue</span>
          </Link>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                className="stat-card"
                key={stat.title}
              >
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={25} />
                </div>

                <div className="stat-information">
                  <p>{stat.title}</p>

                  <h2>
                    {loading ? "..." : stat.value}
                  </h2>

                  <span>{stat.description}</span>
                </div>
              </article>
            );
          })}
        </section>

        {/* Dashboard Content */}
        <section className="dashboard-content">

          <div className="section-heading">
            <div>
              <h2>Recent Issues</h2>
              <p>
                Keep track of your latest civic complaints.
              </p>
            </div>

            <Link to="/my-issues" className="view-all-link">
              View All
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Loading */}
          {loading && (
            <div className="dashboard-message">
              <RefreshCw className="loading-icon" size={26} />
              <p>Loading your complaints...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="dashboard-message error-message">
              <AlertCircle size={25} />
              <p>{error}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && issues.length === 0 && (
            <div className="dashboard-empty">
              <div className="empty-icon">
                <FileText size={35} />
              </div>

              <h3>No complaints yet</h3>

              <p>
                You haven't reported any civic issues.
                Start by reporting your first issue.
              </p>

              <Link
                to="/report-issue"
                className="empty-report-button"
              >
                <PlusCircle size={18} />
                Report Your First Issue
              </Link>
            </div>
          )}

          {/* Issues List */}
          {!loading && !error && issues.length > 0 && (
            <div className="issues-list">
              {issues.slice(0, 5).map((issue) => (
                <Link
                  key={issue._id}
                  to={`/issues/${issue._id}`}
                  className="issue-card"
                >
                  <div className="issue-main">
                    <div className="issue-icon">
                      <MapPin size={21} />
                    </div>

                    <div className="issue-details">
                      <h3>{issue.title}</h3>

                      <p>
                        {issue.category || "Civic Issue"}
                      </p>
                    </div>
                  </div>

                  <div className="issue-right">
                    <span
                      className={`issue-status ${getStatusClass(
                        issue.status
                      )}`}
                    >
                      {issue.status || "Unknown"}
                    </span>

                    <ArrowRight
                      size={18}
                      className="issue-arrow"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}

        </section>

        {/* Bottom Information */}
        <section className="dashboard-footer">
          <div className="footer-icon">
            <CheckCircle size={22} />
          </div>

          <div>
            <h3>Your Voice Matters!</h3>
            <p>
              Every complaint helps improve your local community.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}

export default CitizenDashboard;
