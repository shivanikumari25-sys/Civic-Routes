
import { useEffect, useState } from "react";
import "./Notifications.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`${API}/notifications`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setNotifications(
        Array.isArray(data) ? data : data.notifications || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async id => {
    try {
      const res = await fetch(`${API}/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Unable to update notification");

      setNotifications(prev =>
        prev.map(item =>
          item._id === id ? { ...item, isRead: true } : item
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const markAllRead = async () => {
    try {
      const res = await fetch(`${API}/notifications/read-all`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Unable to update notifications");

      setNotifications(prev =>
        prev.map(item => ({ ...item, isRead: true }))
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteNotification = async id => {
    try {
      const res = await fetch(`${API}/notifications/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Unable to delete notification");

      setNotifications(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (loading) return <p>Loading notifications...</p>;

  return (
    <div className="notifications-page">
      <div className="notification-header">
        <div>
          <h1>Notifications</h1>
          <p>You have {unreadCount} unread notifications.</p>
        </div>

        <button onClick={markAllRead} disabled={unreadCount === 0}>
          Mark All as Read
        </button>
      </div>

      <div className="notification-list">
        {notifications.map(item => (
          <div
            className={`notification-card ${item.isRead ? "read" : "unread"}`}
            key={item._id}
          >
            <div className="notification-icon">🔔</div>

            <div className="notification-content">
              <h3>{item.title || "Civic Routes Update"}</h3>
              <p>{item.message}</p>
              <small>
                {item.createdAt
                  ? new Date(item.createdAt).toLocaleString()
                  : ""}
              </small>
            </div>

            <div className="notification-actions">
              {!item.isRead && (
                <button onClick={() => markAsRead(item._id)}>
                  Mark Read
                </button>
              )}

              <button
                className="notification-delete"
                onClick={() => deleteNotification(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="notification-empty">
            <h2>🔔</h2>
            <h3>No Notifications</h3>
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
