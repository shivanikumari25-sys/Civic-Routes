
import {
  Clock,
  UserCheck,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  CircleDot,
} from "lucide-react";

import "./StatusBadge.css";

function StatusBadge({ status = "Pending" }) {
  const normalizedStatus = String(status)
    .toLowerCase()
    .trim()
    .replace(/[_-]+/g, " ");

  const statusConfig = {
    pending: {
      className: "cr-status-pending",
      icon: Clock,
      label: "Pending",
    },

    submitted: {
      className: "cr-status-pending",
      icon: Clock,
      label: "Submitted",
    },

    assigned: {
      className: "cr-status-assigned",
      icon: UserCheck,
      label: "Assigned",
    },

    "in progress": {
      className: "cr-status-progress",
      icon: RefreshCw,
      label: "In Progress",
    },

    resolved: {
      className: "cr-status-resolved",
      icon: CheckCircle,
      label: "Resolved",
    },

    completed: {
      className: "cr-status-resolved",
      icon: CheckCircle,
      label: "Completed",
    },

    rejected: {
      className: "cr-status-rejected",
      icon: XCircle,
      label: "Rejected",
    },

    cancelled: {
      className: "cr-status-rejected",
      icon: XCircle,
      label: "Cancelled",
    },

    closed: {
      className: "cr-status-closed",
      icon: CheckCircle,
      label: "Closed",
    },
  };

  const config = statusConfig[normalizedStatus] || {
    className: "cr-status-default",
    icon: AlertCircle,
    label: status,
  };

  const Icon = config.icon;

  return (
    <span className={`cr-status-badge ${config.className}`}>
      <Icon size={14} />
      <span>{config.label}</span>
    </span>
  );
}

export default StatusBadge;
