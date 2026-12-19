
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Tag,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./IssueDetails.css";

function IssueDetails() {
  const { id } = useParams();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchIssue = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/issues/${id}`);
      const data = response.data.data;

      setIssue(data?.issue || data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load issue details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssue();
  }, [id]);

  const formatStatus = (status = "pending") =>
    status.toLowerCase().replaceAll("_", "-");

  const formatText = (value = "Not specified") =>
    value.replaceAll("-", " ").replaceAll("_", " ");

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusIcon = (status) => {
    switch (formatStatus(status)) {
      case "resolved":
      case "closed":
        return <CheckCircle size={18} />;

      case "in-progress":
        return <Clock size={18} />;

      case "rejected":
        return <AlertCircle size={18} />;

      default:
        return <FileText size={18} />;
    }
  };

  if (loading) {
    return (
      <main className="issue-details-page">
        <div className="issue-details-state">
          <div className="details-spinner"></div>
          <h2>Loading issue details...</h2>
          <p>Please wait while we fetch your complaint.</p>
        </div>
      </main>
    );
  }

  if (error || !issue) {
    return (
      <main className="issue-details-page">
        <div className="issue-details-state details-error">
          <AlertCircle size={45} />

          <h2>Issue not available</h2>

          <p>{error || "The requested issue could not be found."}</p>

          <div className="details-error-actions">
            <button onClick={fetchIssue} type="button">
              <RefreshCw size={16} />
              Try Again
            </button>

            <Link to="/my-issues">
              Back to My Issues
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const status = formatStatus(issue.status);
  const imageUrl = issue.image?.url || issue.image;

  const statusHistory = Array.isArray(issue.statusHistory)
    ? issue.statusHistory
    : [];

  return (
    <main className="issue-details-page">
      <div className="issue-details-container">

        {/* Back Navigation */}
        <Link to="/my-issues" className="details-back-link">
          <ArrowLeft size={18} />
          Back to My Issues
        </Link>

        {/* Page Header */}
        <section className="details-page-header">
          <div>
            <span className="details-eyebrow">
              CITIZEN DASHBOARD / ISSUE DETAILS
            </span>

            <h1>Complaint Details</h1>

            <p>
              View your reported issue and track its resolution progress.
            </p>
          </div>

          <span className={`details-status status-${status}`}>
            {getStatusIcon(status)}
            {formatText(status)}
          </span>
        </section>

        <div className="issue-details-layout">

          {/* Main Details */}
          <section className="issue-details-main">

            {/* Issue Information */}
            <article className="details-card">
              <div className="details-card-heading">
                <div className="details-heading-icon">
                  <FileText size={20} />
                </div>

                <div>
                  <h2>Issue Information</h2>
                  <p>Complete information about your complaint</p>
                </div>
              </div>

              <div className="details-title-section">
                <span className="details-label">ISSUE TITLE</span>
                <h2>{issue.title}</h2>
              </div>

              <div className="details-description-section">
                <span className="details-label">DESCRIPTION</span>

                <p>
                  {issue.description || "No description available."}
                </p>
              </div>

              <div className="details-info-grid">
                <div className="details-info-item">
                  <div className="details-info-icon category-info-icon">
                    <Tag size={18} />
                  </div>

                  <div>
                    <span>Category</span>
                    <strong>{formatText(issue.category)}</strong>
                  </div>
                </div>

                <div className="details-info-item">
                  <div className="details-info-icon date-info-icon">
                    <CalendarDays size={18} />
                  </div>

                  <div>
                    <span>Reported On</span>
                    <strong>{formatDate(issue.createdAt)}</strong>
                  </div>
                </div>
              </div>
            </article>

            {/* Issue Image */}
            <article className="details-card">
              <div className="details-card-heading">
                <div className="details-heading-icon">
                  <ImageIcon size={20} />
                </div>

                <div>
                  <h2>Issue Photograph</h2>
                  <p>Image submitted with your complaint</p>
                </div>
              </div>

              {imageUrl ? (
                <div className="details-image-wrapper">
                  <img
                    src={imageUrl}
                    alt={`Photograph of ${issue.title}`}
                    className="details-issue-image"
                  />
                </div>
              ) : (
                <div className="details-no-image">
                  <ImageIcon size={35} />
                  <p>No photograph was uploaded for this issue.</p>
                </div>
              )}
            </article>

            {/* Location */}
            <article className="details-card">
              <div className="details-card-heading">
                <div className="details-heading-icon">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2>Issue Location</h2>
                  <p>Where this civic issue was reported</p>
                </div>
              </div>

              <div className="details-location-box">
                <MapPin size={21} />

                <div>
                  <span>Reported Address</span>

                  <strong>
                    {issue.address ||
                      issue.location?.address ||
                      "Location not available"}
                  </strong>
                </div>
              </div>
            </article>

          </section>

          {/* Sidebar */}
          <aside className="issue-details-sidebar">

            {/* Current Status */}
            <article className="details-card status-summary-card">
              <div className="details-card-heading">
                <div className="details-heading-icon">
                  <Clock size={20} />
                </div>

                <div>
                  <h2>Current Status</h2>
                  <p>Complaint progress</p>
                </div>
              </div>

              <div className={`status-summary-badge status-${status}`}>
                {getStatusIcon(status)}
                {formatText(status)}
              </div>

              <p className="status-summary-message">
                {status === "resolved"
                  ? "Your reported issue has been resolved."
                  : status === "in-progress"
                  ? "Your complaint is currently being addressed."
                  : status === "rejected"
                  ? "Your complaint was rejected. Check with the administration for more information."
                  : status === "closed"
                  ? "This complaint has been closed."
                  : "Your complaint has been submitted and is awaiting further action."}
              </p>
            </article>
            <article className="details-card reference-card">
              <span className="details-label">COMPLAINT REFERENCE</span>

              <h2>
                #{issue._id?.slice(-8).toUpperCase() || "N/A"}
              </h2>

              <p>Keep this reference ID for future communication.</p>
            </article>

            {/* Status History */}
            <article className="details-card history-card">
              <div className="details-card-heading">
                <div className="details-heading-icon">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <h2>Status History</h2>
                  <p>Updates on your complaint</p>
                </div>
              </div>

              {statusHistory.length > 0 ? (
                <div className="details-timeline">
                  {statusHistory.map((item, index) => (
                    <div className="timeline-item" key={item._id || index}>
                      <div className="timeline-dot"></div>

                      <div>
                        <strong>
                          {formatText(item.status || "Updated")}
                        </strong>

                        <p>
                          {item.note ||
                            item.remarks ||
                            "Complaint status updated."}
                        </p>

                        <span>
                          {formatDate(item.createdAt || item.updatedAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="history-empty">
                  <Clock size={25} />
                  <p>No additional status updates available yet.</p>
                </div>
              )}
            </article>

          </aside>
        </div>
        <div className="details-bottom-navigation">
          <Link to="/my-issues">
            <ArrowLeft size={17} />
            Back to All Issues
          </Link>

          <Link to="/report-issue" className="details-report-link">
            Report Another Issue
          </Link>
        </div>

      </div>
    </main>
  );
}

export default IssueDetails;
