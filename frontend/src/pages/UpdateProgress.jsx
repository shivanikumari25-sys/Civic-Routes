
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./UpdateProgress.css";

const API = "http://localhost:5000/api";

function UpdateProgress() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [progressNote, setProgressNote] = useState("");
  const [resolution, setResolution] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

        const currentIssue = data.issue || data;

        setIssue(currentIssue);
        setStatus(currentIssue.status || "Pending");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (status === "Resolved" && !resolution.trim()) {
      setError("Please enter resolution details.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API}/issues/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          status,
          progressNote,
          resolution,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update progress");
      }

      navigate(`/staff/issues/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="up-container">Loading...</div>;
  if (!issue) return <div className="up-container">{error || "Complaint not found."}</div>;

  return (
    <div className="up-container">
      <Link to={`/staff/issues/${id}`} className="up-back">
        ← Back to Complaint
      </Link>

      <div className="up-card">
        <h1>Update Complaint Progress</h1>

        <div className="up-issue-info">
          <h3>{issue.title}</h3>
          <p>Category: {issue.category || "Not specified"}</p>
          <p>Current Status: {issue.status || "Unknown"}</p>
        </div>

        {error && <div className="up-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Update Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <label>Progress Note</label>
          <textarea
            value={progressNote}
            onChange={(e) => setProgressNote(e.target.value)}
            placeholder="Describe the work completed or current progress..."
            rows="4"
          />

          {status === "Resolved" && (
            <>
              <label>Resolution Details</label>
              <textarea
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                placeholder="Explain how this complaint was resolved..."
                rows="4"
                required
              />
            </>
          )}

          <button type="submit" disabled={saving}>
            {saving ? "Updating..." : "Submit Progress"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateProgress;
