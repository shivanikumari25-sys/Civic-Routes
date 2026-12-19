import { Link } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  FileText,
  AlertCircle,
} from "lucide-react";

import "./ReportIssues.css";

const recentIssues = [
  {
    _id: "CR001",
    title: "Road Damage Near Main Market",
    category: "Road Damage",
    location: "Main Market, Sonbhadra",
    date: "07 Dec 2026",
    status: "Pending",
    priority: "High",
  },
  {
    _id: "CR002",
    title: "Garbage Collection Required",
    category: "Garbage",
    location: "Ward No. 5, Sonbhadra",
    date: "06 Dec 2026",
    status: "In Progress",
    priority: "Medium",
  },
  {
    _id: "CR003",
    title: "Street Light Not Working",
    category: "Street Light",
    location: "Civil Lines, Sonbhadra",
    date: "05 Dec 2026",
    status: "Resolved",
    priority: "Low",
  },
  {
    _id: "CR004",
    title: "Water Leakage Problem",
    category: "Water Leakage",
    location: "Station Road, Sonbhadra",
    date: "04 Dec 2026",
    status: "Assigned",
    priority: "High",
  },
];

function RecentIssues({ issues = recentIssues, title = "Recent Issues" }) {
  return (
    <section className="recent-issues-card">
      <div className="recent-issues-header">
        <div>
          <h2>{title}</h2>
          <p>Latest reported civic complaints</p>
        </div>

        <Link to="/my-issues" className="view-all-link">
          View All <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="recent-issues-list">
        {issues.length > 0 ? (
          issues.map((issue) => (
            <div className="recent-issue-item" key={issue._id}>
              <div className="recent-issue-icon">
                <FileText size={21} />
              </div>

              <div className="recent-issue-content">
                <div className="recent-issue-title-row">
                  <h3>{issue.title}</h3>

                  <span
                    className={`recent-status status-${(
                      issue.status || "pending"
                    )
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {issue.status || "Pending"}
                  </span>
                </div>

                <div className="recent-issue-meta">
                  <span>
                    <AlertCircle size={14} />
                    {issue.category}
                  </span>

                  <span>
                    <MapPin size={14} />
                    {issue.location}
                  </span>

                  <span>
                    <CalendarDays size={14} />
                    {issue.date
                      ? new Date(issue.date).toLocaleDateString("en-IN")
                      : "Date unavailable"}
                  </span>
                </div>
              </div>

              <Link
                to={`/issues/${issue._id}`}
                className="recent-issue-arrow"
                aria-label={`View ${issue.title}`}
              >
                <ArrowUpRight size={19} />
              </Link>
            </div>
          ))
        ) : (
          <div className="recent-issues-empty">
            <FileText size={35} />
            <h3>No Issues Found</h3>
            <p>There are no recent complaints to display.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentIssues;