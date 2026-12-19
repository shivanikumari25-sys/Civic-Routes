
import { Link } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";

import "./IssueCard.css";

function IssueCard({ issue = {} }) {
  const {
    _id,
    title = "Untitled Issue",
    description = "No description available",
    category = "General",
    status = "Pending",
    priority = "Medium",
    location = "Location unavailable",
    createdAt,
    image,
  } = issue;

  const statusClass = String(status)
    .toLowerCase()
    .replace(/\s+/g, "-");

  const priorityClass = String(priority)
    .toLowerCase()
    .replace(/\s+/g, "-");

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";

  return (
    <article className="issue-card">

      {/* Issue Image */}
      {image && (
        <div className="issue-card-image">
          <img
            src={image}
            alt={title}
            loading="lazy"
          />

          <span className="issue-image-category">
            {category}
          </span>
        </div>
      )}

      {/* Card Content */}
      <div className="issue-card-content">

        {/* Top Section */}
        <div className="issue-card-top">

          {!image && (
            <span className="issue-category">
              {category}
            </span>
          )}

          <span className={`issue-status ${statusClass}`}>
            <span className="status-dot"></span>
            {status}
          </span>

        </div>

        {/* Title */}
        <h3 className="issue-card-title">
          {title}
        </h3>

        {/* Description */}
        <p className="issue-description">
          {description}
        </p>

        {/* Issue Information */}
        <div className="issue-card-info">

          <div className="issue-info-item">
            <MapPin size={17} />
            <span>{location}</span>
          </div>

          <div className="issue-info-item">
            <CalendarDays size={17} />
            <span>{formattedDate}</span>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="issue-card-bottom">

          <span className={`issue-priority ${priorityClass}`}>
            <AlertCircle size={16} />
            {priority} Priority
          </span>

          {_id ? (
            <Link
              to={`/issues/${_id}`}
              className="issue-view-btn"
              aria-label={`View details for ${title}`}
            >
              View Details
              <ArrowUpRight size={17} />
            </Link>
          ) : (
            <span className="issue-view-disabled">
              Details unavailable
            </span>
          )}

        </div>

      </div>
    </article>
  );
}

export default IssueCard;
