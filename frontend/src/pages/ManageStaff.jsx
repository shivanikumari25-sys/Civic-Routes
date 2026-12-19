
import { useEffect, useState } from "react";
import "./ManageStaff.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ManageStaff() {
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: ""
  });

  const token = localStorage.getItem("token");

  const fetchStaff = async () => {
    try {
      const res = await fetch(`${API}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      const users = Array.isArray(data) ? data : data.users || [];
      setStaff(users.filter(user => user.role === "staff"));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleAdd = async e => {
    e.preventDefault();

    try {
      const res = await fetch(`${API}/users/staff`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to add staff");

      setForm({ name: "", email: "", password: "", department: "" });
      fetchStaff();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteStaff = async id => {
    if (!window.confirm("Delete this staff member?")) return;

    try {
      const res = await fetch(`${API}/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Delete failed");

      setStaff(prev => prev.filter(user => user._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const filtered = staff.filter(user =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="staff-page">
      <h1>Manage Staff</h1>
      <p className="staff-subtitle">Manage municipal staff members.</p>

      <form className="staff-form" onSubmit={handleAdd}>
        <h3>Add New Staff</h3>

        <input
          placeholder="Full Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
        />

        <input
          placeholder="Department ID"
          value={form.department}
          onChange={e => setForm({ ...form, department: e.target.value })}
        />

        <button type="submit">Add Staff</button>
      </form>

      <input
        className="staff-search"
        placeholder="Search staff..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="staff-table-wrap">
        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.department?.name || user.department || "Not assigned"}</td>
                <td>
                  <button onClick={() => deleteStaff(user._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <p>No staff members found.</p>}
      </div>
    </div>
  );
}

export default ManageStaff;
