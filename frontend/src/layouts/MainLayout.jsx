
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="cr-main-layout">

      {/* Navigation */}
      <header className="cr-main-header">
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="cr-main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="cr-main-footer">
        <Footer />
      </footer>

    </div>
  );
}

export default MainLayout;
