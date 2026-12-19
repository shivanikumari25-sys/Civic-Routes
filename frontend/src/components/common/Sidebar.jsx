
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  Building2,
  UserCog,
  BarChart3,
  Settings,
  Bell,
  MapPin,
  X,
  ClipboardList,
  Map,
} from "lucide-react";

import "./Sidebar.css";

const adminMenu = [
  { label: "Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
  { label: "Complaints", path: "/manage-complaints", icon: FileText },
  { label: "Users", path: "/manage-users", icon: Users },
  { label: "Departments", path: "/manage-departments", icon: Building2 },
  { label: "Staff", path: "/manage-staff", icon: UserCog },
  { label: "Reports", path: "/admin-reports", icon: BarChart3 },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Settings", path: "/admin-settings", icon: Settings },
];

const citizenMenu = [
  { label: "Dashboard", path: "/citizen-dashboard", icon: LayoutDashboard },
  { label: "Report Issue", path: "/report-issue", icon: FileText },
  { label: "My Issues", path: "/my-issues", icon: ClipboardList },
  { label: "Nearby Issues", path: "/nearby-issues", icon: Map },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: Users },
];

const staffMenu = [
  { label: "Dashboard", path: "/staff-dashboard", icon: LayoutDashboard },
  { label: "Assigned Issues", path: "/assigned-issues", icon: ClipboardList },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: Users },
];

function Sidebar({
  title,
  role = "admin",
  menuItems,
  isOpen = true,
  onClose,
}) {
  const menus = {
    admin: adminMenu,
    citizen: citizenMenu,
    staff: staffMenu,
  };

  const items = menuItems || menus[role] || adminMenu;

  return (
    <>
      <div
        className={`cr-sidebar-overlay ${
          isOpen ? "cr-sidebar-overlay-active" : ""
        }`}
        onClick={onClose}
      />

      <aside
        className={`cr-sidebar ${
          isOpen ? "cr-sidebar-open" : ""
        }`}
      >
        <div className="cr-sidebar-header">
          <div className="cr-sidebar-brand">
            <MapPin size={26} />
            <span>Civic Routes</span>
          </div>

          <button
            type="button"
            className="cr-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="cr-sidebar-title">
          {title || `${role.charAt(0).toUpperCase()}${role.slice(1)} Panel`}
        </div>

        <nav className="cr-sidebar-nav">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin-dashboard" ||
                     item.path === "/citizen-dashboard" ||
                     item.path === "/staff-dashboard"}
                onClick={onClose}
                className={({ isActive }) =>
                  `cr-sidebar-link ${
                    isActive ? "cr-sidebar-link-active" : ""
                  }`
                }
              >
                {Icon && <Icon size={19} />}
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="cr-sidebar-footer">
          <MapPin size={15} />
          <span>Civic Routes © {new Date().getFullYear()}</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
