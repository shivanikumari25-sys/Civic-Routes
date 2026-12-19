
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./MyIssues.css";

function MyIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      setError(
        err.response?.data?.message ||
        "Unable to load your issues. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const getStatus = (status = "pending") =>
    status.toLowerCase().replaceAll("_", "-");

  const getStats = () => ({
    total: issues.length,
    pending: issues.filter(
      (issue) => getStatus(issue.status) === "pending" ||
        getStatus(issue.status) === "submitted"
    ).length,
    progress: issues.filter(
      (issue) => getStatus(issue.status) === "in-progress"
    ).length,
    resolved: issues.filter(
      (issue) => getStatus(issue.status) === "resolved"
    ).length,
  });

  const stats = getStats();

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatCategory = (category = "Other") =>
    category.replaceAll("-", " ").replaceAll("_", " ");

  return (
    <main className="my-issues-page">
      <div className="my-issues-container">

        {/* Page Header */}
        <section className="my-issues-header">
          <div>
            <span className="my-issues-eyebrow">
              CITIZEN DASHBOARD
            </span>

            <h1>My Reported Issues</h1>

            <p>
              Track your complaints and stay updated on their progress.
            </p>
          </div>

          <Link to="/report-issue" className="report-new-btn">
            <Plus size={19} />
            Report New Issue
          </Link>
        </section>

        {/* Statistics */}
        <section className="issue-stats-grid">

          <div className="issue-stat-card">
            <div className="issue-stat-icon total-icon">
              <FileText size={22} />
            </div>
            <div>
              <p>Total Issues</p>
              <h2>{stats.total}</h2>
            </div>
          </div>

          <div className="issue-stat-card">
            <div className="issue-stat-icon pending-icon">
              <Clock size={22} />
            </div>
            <div>
              <p>Pending</p>
              <h2>{stats.pending}</h2>
            </div>
          </div>

          <div className="issue-stat-card">
            <div className="issue-stat-icon progress-icon">
              <AlertCircle size={22} />
            </div>
            <div>
              <p>In Progress</p>
              <h2>{stats.progress}</h2>
            </div>
          </div>

          <div className="issue-stat-card">
            <div className="issue-stat-icon resolved-icon">
              <CheckCircle size={22} />
            </div>
            <div>
              <p>Resolved</p>
              <h2>{stats.resolved}</h2>
            </div>
          </div>

        </section>

        {/* Issues Section */}
        <section className="my-issues-content">

          <div className="issues-section-heading">
            <div>
              <h2>Your Complaints</h2>
              <p>
                {issues.length} {issues.length === 1 ? "issue" : "issues"} reported
              </p>
            </div>

            <button
              className="refresh-issues-btn"
              onClick={fetchIssues}
              disabled={loading}
              type="button"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="issues-state">
              <div className="issues-spinner"></div>
              <h3>Loading your issues...</h3>
              <p>Please wait while we fetch your complaints.</p>
            </div>
          ) : error ? (
            /* Error */
            <div className="issues-state error-state">
              <AlertCircle size={42} />
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button onClick={fetchIssues} type="button">
                Try Again
              </button>
            </div>
          ) : issues.length === 0 ? (
            /* Empty State */
            <div className="issues-state empty-state">
              <div className="empty-state-icon">
                <FileText size={38} />
              </div>

              <h3>No issues reported yet</h3>

              <p>
                You haven't reported any civic issues. Report your first
                complaint and help make your community better.
              </p>

              <Link to="/report-issue" className="empty-report-btn">
                <Plus size={18} />
                Report Your First Issue
              </Link>
            </div>
          ) : (
            /* Issue Cards */
            <div className="my-issues-grid">
              {issues.map((issue) => {
                const status = getStatus(issue.status);

                return (
                  <article
                    key={issue._id}
                    className="my-issue-card"
                  >
                    <div className="issue-card-top">
                      <span className="issue-category">
                        {formatCategory(issue.category)}
                      </span>

                      <span className={`issue-status status-${status}`}>
                        {status.replaceAll("-", " ")}
                      </span>
                    </div>

                    <h3>{issue.title}</h3>

                    <p className="issue-description">
                      {issue.description}
                    </p>

                    <div className="issue-card-meta">
                      <span>
                        <MapPin size={15} />
                        {issue.address || issue.location?.address || "Location not provided"}
                      </span>

                      <span>
                        <CalendarDays size={15} />
                        {formatDate(issue.createdAt)}
                      </span>
                    </div>

                    <div className="issue-card-footer">
                      <span className="issue-id">
                        ID: {issue._id?.slice(-8).toUpperCase()}
                      </span>

                      <Link
                        to={`/issues/${issue._id}`}
                        className="view-issue-link"
                      >
                        View Details
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

        </section>

      </div>
    </main>
  );
}

export default MyIssues;
