
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./StaffIssuesDetails.css";

const API = "http://localhost:5000/api";

function StaffIssuesDetails() {
  const { id } = useParams();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIssue = async () => {
      try {
        const response = await fetch(`${API}/issues/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load complaint");
        }

        setIssue(data.issue || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [id]);

  if (loading) return <div className="sid-container">Loading complaint...</div>;
  if (error) return <div className="sid-container sid-error">{error}</div>;
  if (!issue) return <div className="sid-container">Complaint not found.</div>;

  return (
    <div className="sid-container">
      <Link to="/staff/dashboard" className="sid-back">
        ← Back to Dashboard
      </Link>

      <div className="sid-card">
        <div className="sid-heading">
          <div>
            <h1>{issue.title || "Complaint Details"}</h1>
            <p>Complaint ID: {issue._id}</p>
          </div>

          <span className="sid-status">{issue.status || "Unknown"}</span>
        </div>

        {issue.image && (
          <img
            src={issue.image}
            alt="Complaint"
            className="sid-image"
          />
        )}

        <div className="sid-information">
          <div>
            <h3>Category</h3>
            <p>{issue.category || "Not specified"}</p>
          </div>

          <div>
            <h3>Location</h3>
            <p>{issue.location?.address || issue.address || "Not available"}</p>
          </div>

          <div>
            <h3>Reported By</h3>
            <p>{issue.reportedBy?.name || issue.user?.name || "Not available"}</p>
          </div>

          <div>
            <h3>Contact Email</h3>
            <p>{issue.reportedBy?.email || issue.user?.email || "Not available"}</p>
          </div>

          <div>
            <h3>Reported Date</h3>
            <p>
              {issue.createdAt
                ? new Date(issue.createdAt).toLocaleString()
                : "Not available"}
            </p>
          </div>
        </div>

        <div className="sid-description">
          <h2>Complaint Description</h2>
          <p>{issue.description || "No description provided."}</p>
        </div>

        <Link
          to={`/staff/update-progress/${issue._id}`}
          className="sid-update-btn"
        >
          Update Complaint Progress
        </Link>
      </div>
    </div>
  );
}

export default StaffIssuesDetails;
