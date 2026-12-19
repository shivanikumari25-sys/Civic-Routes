
import { useEffect, useState } from "react";
import "./ManageDepartments.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ManageDepartments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchDepartments = async () => {
    try {
      const res = await fetch(`${API}/departments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setDepartments(Array.isArray(data) ? data : data.departments || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const addDepartment = async e => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const res = await fetch(`${API}/departments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, description })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to add department");

      setName("");
      setDescription("");
      fetchDepartments();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteDepartment = async id => {
    if (!window.confirm("Delete this department?")) return;

    try {
      const res = await fetch(`${API}/departments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Delete failed");

      setDepartments(prev => prev.filter(dep => dep._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <p>Loading departments...</p>;

  return (
    <div className="departments-page">
      <h1>Manage Departments</h1>
      <p className="dp-subtitle">Organize civic service departments.</p>

      <form className="dp-form" onSubmit={addDepartment}>
        <h3>Add New Department</h3>

        <input
          placeholder="Department Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Department Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button type="submit">+ Add Department</button>
      </form>

      <div className="dp-grid">
        {departments.map(dep => (
          <div className="dp-card" key={dep._id}>
            <div className="dp-icon">🏢</div>
            <h3>{dep.name}</h3>
            <p>{dep.description || "No description available."}</p>
            <button onClick={() => deleteDepartment(dep._id)}>Delete</button>
          </div>
        ))}
      </div>

      {!departments.length && <p>No departments available.</p>}
    </div>
  );
}

export default ManageDepartments;
