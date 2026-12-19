
import { useState } from "react";
import "./NearbyIssues.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function NearbyIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const findNearbyIssues = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        try {
          const params = new URLSearchParams({
            latitude,
            longitude
          });

          const res = await fetch(`${API}/issues/nearby?${params}`, {
            headers: { Authorization: `Bearer ${token}` }
          });

          const data = await res.json();
          if (!res.ok) throw new Error(data.message || "Unable to fetch issues");

          setIssues(Array.isArray(data) ? data : data.issues || []);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Please allow location access to find nearby issues.");
        setLoading(false);
      }
    );
  };

  const filteredIssues = issues.filter(issue =>
    category === "All" || issue.category === category
  );

  return (
    <div className="nearby-page">
      <div className="nearby-header">
        <div>
          <h1>Nearby Issues</h1>
          <p>Discover civic problems reported around your location.</p>
        </div>

        <button onClick={findNearbyIssues}>
          <span>📍</span> Find Near Me
        </button>
      </div>

      <div className="nearby-info">
        <h3>🌍 Explore Your Neighborhood</h3>
        <p>Find potholes, garbage, water leakage and other civic issues.</p>
      </div>

      <div className="nearby-filters">
        <label>Filter by Category</label>
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>All</option>
          <option>Road</option>
          <option>Garbage</option>
          <option>Water</option>
          <option>Streetlight</option>
          <option>Other</option>
        </select>
      </div>

      {loading && <p>Finding nearby issues...</p>}
      {error && <p className="nearby-error">{error}</p>}

      <div className="nearby-grid">
        {filteredIssues.map(issue => (
          <div className="nearby-card" key={issue._id}>
            {issue.image && (
              <img src={issue.image} alt={issue.title} />
            )}

            <div className="nearby-card-content">
              <span className="nearby-category">{issue.category}</span>
              <h3>{issue.title}</h3>
              <p>{issue.description}</p>
              <p>📍 {issue.location?.address || issue.address || "Location unavailable"}</p>
              <span className="nearby-status">{issue.status}</span>
            </div>
          </div>
        ))}
      </div>

      {!loading && !error && issues.length === 0 && (
        <div className="nearby-empty">
          <h3>No nearby issues loaded</h3>
          <p>Click Find Near Me to discover reported issues.</p>
        </div>
      )}
    </div>
  );
}

export default NearbyIssues;
