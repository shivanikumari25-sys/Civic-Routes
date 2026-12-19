
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

import "./AnalyticsChart.css";

const defaultData = [
  { month: "Jan", complaints: 40, resolved: 25 },
  { month: "Feb", complaints: 55, resolved: 35 },
  { month: "Mar", complaints: 65, resolved: 48 },
  { month: "Apr", complaints: 45, resolved: 30 },
  { month: "May", complaints: 80, resolved: 60 },
  { month: "Jun", complaints: 70, resolved: 55 },
];

const defaultPieData = [
  { name: "Pending", value: 35, color: "#f59e0b" },
  { name: "In Progress", value: 25, color: "#3b82f6" },
  { name: "Resolved", value: 30, color: "#22c55e" },
  { name: "Rejected", value: 10, color: "#ef4444" },
];

function AnalyticsChart({
  title = "Complaints Analytics",
  subtitle = "Monthly complaint overview",
  data = defaultData,
  pieData = defaultPieData,
  type = "bar",
}) {
  const renderChart = () => {
    switch (type) {
      case "line":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="complaints"
                stroke="#2563eb"
                strokeWidth={3}
                name="Complaints"
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="resolved"
                stroke="#22c55e"
                strokeWidth={3}
                name="Resolved"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case "pie":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius="75%"
                innerRadius="45%"
                paddingAngle={3}
                label
              >
                {pieData.map((item, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={item.color}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case "bar":
      default:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="complaints"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                name="Complaints"
              />
              <Bar
                dataKey="resolved"
                fill="#22c55e"
                radius={[6, 6, 0, 0]}
                name="Resolved"
              />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="cr-analytics-card">
      <div className="cr-analytics-header">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="cr-analytics-chart">
        {renderChart()}
      </div>
    </div>
  );
}

export default AnalyticsChart;
