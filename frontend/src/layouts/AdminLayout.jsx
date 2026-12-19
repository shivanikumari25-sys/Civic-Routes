
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, ShieldCheck } from "lucide-react";

import Sidebar from "../components/common/Sidebar";
import "./AdminLayout.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="cr-admin-layout">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="cr-admin-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`cr-admin-sidebar ${
          sidebarOpen ? "active" : ""
        }`}
      >
        <Sidebar
          role="admin"
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />
      </aside>

      {/* Main Area */}
      <div className="cr-admin-main">

        {/* Admin Header */}
        <header className="cr-admin-header">

          <div className="cr-admin-header-left">

            <button
              type="button"
              className="cr-admin-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle admin sidebar"
              aria-expanded={sidebarOpen}
            >
              <Menu size={23} />
            </button>

            <div className="cr-admin-brand">
              <div className="cr-admin-brand-icon">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h2>Admin Panel</h2>
                <span>Civic Routes Management</span>
              </div>
            </div>

          </div>

          <div className="cr-admin-header-right">
            <span className="cr-admin-status-dot"></span>
            <span>Administrator</span>
          </div>

        </header>

        {/* Page Content */}
        <main className="cr-admin-content">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="cr-admin-footer">
          <p>
            © {new Date().getFullYear()} Civic Routes.
            Admin Dashboard.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default AdminLayout;
