
import {
  Bell,
  CheckCircle,
  AlertCircle,
  Info,
  Clock,
  Trash2,
} from "lucide-react";
import "./NotificationCard.css";
function NotificationCard({
  notification = {},
  onRead,
  onDelete,
}) {
  const {
    _id,
    title = "Notification",
    message = "You have a new notification.",
    type = "info",
    isRead = false,
    createdAt,
  } = notification;

  const icons = {
    success: <CheckCircle size={21} />,
    warning: <AlertCircle size={21} />,
    error: <AlertCircle size={21} />,
    info: <Info size={21} />,
    default: <Bell size={21} />,
  };

  return (
    <div className={`notification-card ${isRead ? "read" : "unread"}`}>
      <div className={`notification-icon ${type}`}>
        {icons[type] || icons.default}
      </div>

      <div className="notification-content">
        <h4>{title}</h4>
        <p>{message}</p>

        <span className="notification-time">
          <Clock size={13} />
          {createdAt
            ? new Date(createdAt).toLocaleString()
            : "Recently"}
        </span>
      </div>

      <div className="notification-actions">
        {!isRead && (
          <button
            type="button"
            onClick={() => onRead?.(_id)}
            title="Mark as read"
          >
            <CheckCircle size={18} />
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete?.(_id)}
          title="Delete notification"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default NotificationCard;
