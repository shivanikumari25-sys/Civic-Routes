
import { useEffect, useState } from "react";
import "./ManageUsers.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");

  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setUsers(Array.isArray(data) ? data : data.users || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async id => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`${API}/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Unable to delete user");

      setUsers(prev => prev.filter(user => user._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const filtered = users.filter(user => {
    const matchesSearch =
      `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase());

    return matchesSearch && (role === "All" || user.role === role);
  });

  return (
    <div className="users-page">
      <h1>Manage Users</h1>
      <p className="users-subtitle">Manage all registered Civic Routes users.</p>

      <div className="users-stats">
        <div><h2>{users.length}</h2><p>Total Users</p></div>
        <div><h2>{users.filter(u => u.role === "citizen").length}</h2><p>Citizens</p></div>
        <div><h2>{users.filter(u => u.role === "staff").length}</h2><p>Staff</p></div>
        <div><h2>{users.filter(u => u.role === "admin").length}</h2><p>Admins</p></div>
      </div>

      <div className="users-filters">
        <input
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>All</option>
          <option value="citizen">Citizen</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className="user-role">{user.role}</span></td>
                <td>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "—"}
                </td>
                <td>
                  {user.role !== "admin" && (
                    <button onClick={() => deleteUser(user._id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!filtered.length && <p>No users found.</p>}
      </div>
    </div>
  );
}

export default ManageUsers;
