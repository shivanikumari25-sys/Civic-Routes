
import { CalendarDays, Plus, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./DashboardHeader.css";

function DashboardHeader({
  title = "Dashboard",
  subtitle = "Welcome back! Here's your overview.",
  userName = "",
  showButton = false,
  buttonText = "Report New Issue",
  buttonLink = "/report-issue",
  onRefresh,
}) {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="cr-dashboard-header">
      <div className="cr-dashboard-heading">
        <div className="cr-dashboard-title-row">
          <div>
            <h1>{title}</h1>

            <p>
              {userName ? `Hello, ${userName}! ` : ""}
              {subtitle}
            </p>
          </div>
        </div>

        <div className="cr-dashboard-meta">
          <span>
            <CalendarDays size={17} />
            {today}
          </span>

          {onRefresh && (
            <button
              type="button"
              className="cr-dashboard-refresh"
              onClick={onRefresh}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          )}
        </div>
      </div>

      {showButton && (
        <button
          type="button"
          className="cr-dashboard-action"
          onClick={() => navigate(buttonLink)}
        >
          <Plus size={19} />
          {buttonText}
        </button>
      )}
    </div>
  );
}

export default DashboardHeader;
