
import {
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Building2,
  TrendingUp,
} from "lucide-react";
import "./StatCard.css";

const iconMap = {
  total: FileText,
  pending: Clock,
  resolved: CheckCircle,
  progress: TrendingUp,
  complaints: AlertTriangle,
  users: Users,
  departments: Building2,
};

function StatCard({
  title = "Total Issues",
  value = 0,
  icon = "total",
  color = "blue",
  change,
  description,
}) {
  const Icon = iconMap[icon] || FileText;

  return (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-card-top">
        <div className="stat-card-icon">
          <Icon size={24} />
        </div>

        {change && (
          <span className="stat-change">
            {change}
          </span>
        )}
      </div>

      <div className="stat-card-info">
        <p>{title}</p>
        <h2>{value}</h2>

        {description && (
          <span>{description}</span>
        )}
      </div>
    </div>
  );
}

export default StatCard;
