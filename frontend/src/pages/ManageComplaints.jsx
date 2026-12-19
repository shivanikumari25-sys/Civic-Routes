
import { useEffect, useState } from "react";
import "./ManageComplaints.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const token = localStorage.getItem("token");

  const fetchComplaints = async () => {
    try {
      const response = await fetch(`${API}/issues`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setComplaints(Array.isArray(data) ? data : data.issues || []);
    } catch (error) {
      console.error("Complaints error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`${API}/issues/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error("Update failed");

      fetchComplaints();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    try {
      const response = await fetch(`${API}/issues/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) throw new Error("Delete failed");

      setComplaints(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const filtered = complaints.filter(item => {
    const matchesSearch =
      (item.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.category || "").toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  if (loading) return <p className="mc-loading">Loading complaints...</p>;

  return (
    <div className="manage-complaints">
      <div className="mc-header">
        <div>
          <h1>Manage Complaints</h1>
          <p>Monitor and manage citizen complaints.</p>
        </div>
        <span>Total: {complaints.length}</span>
      </div>

      <div className="mc-stats">
        <div><h3>{complaints.length}</h3><p>Total Issues</p></div>
        <div><h3>{complaints.filter(x => x.status === "Pending").length}</h3><p>Pending</p></div>
        <div><h3>{complaints.filter(x => x.status === "In Progress").length}</h3><p>In Progress</p></div>
        <div><h3>{complaints.filter(x => x.status === "Resolved").length}</h3><p>Resolved</p></div>
      </div>

      <div className="mc-toolbar">
        <input
          placeholder="Search complaints..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Rejected</option>
        </select>
      </div>

      <div className="mc-table-wrapper">
        <table className="mc-table">
          <thead>
            <tr>
              <th>Complaint</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Update Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(item => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>{item.location?.address || item.address || "Not available"}</td>
                <td>
                  <span className={`mc-status ${item.status?.toLowerCase().replace(" ", "-")}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <select
                    value={item.status || "Pending"}
                    onChange={e => updateStatus(item._id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Rejected</option>
                  </select>
                </td>
                <td>
                  <button className="mc-delete" onClick={() => deleteComplaint(item._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr><td colSpan="6">No complaints found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageComplaints;
