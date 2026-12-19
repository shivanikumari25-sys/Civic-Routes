
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, ClipboardCheck } from "lucide-react";

import Sidebar from "../components/common/Sidebar";
import "./StaffLayout.css";

function StaffLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="cr-staff-layout">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="cr-staff-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Staff Sidebar */}
      <aside
        className={`cr-staff-sidebar ${
          sidebarOpen ? "active" : ""
        }`}
      >
        <Sidebar
          role="staff"
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />
      </aside>

      {/* Main Section */}
      <div className="cr-staff-main">

        {/* Header */}
        <header className="cr-staff-header">

          <div className="cr-staff-header-left">

            <button
              type="button"
              className="cr-staff-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle staff sidebar"
              aria-expanded={sidebarOpen}
            >
              <Menu size={23} />
            </button>

            <div className="cr-staff-brand">

              <div className="cr-staff-brand-icon">
                <ClipboardCheck size={22} />
              </div>

              <div>
                <h2>Staff Portal</h2>
                <span>Civic Routes Operations</span>
              </div>

            </div>

          </div>

          <div className="cr-staff-header-right">
            <span className="cr-staff-online-dot"></span>
            <span>Staff Workspace</span>
          </div>

        </header>

        {/* Staff Pages */}
        <main className="cr-staff-content">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="cr-staff-footer">
          <p>
            © {new Date().getFullYear()} Civic Routes.
            Staff Portal.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default StaffLayout;
