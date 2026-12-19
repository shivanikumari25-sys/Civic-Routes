
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import CitizenDashboard from "./pages/CitizenDashboard";
import ReportIssue from "./pages/ReportIssue";
import MyIssues from "./pages/MyIssues";
import IssueDetails from "./pages/IssueDetails";
import Profile from "./pages/Profile";
import NearbyIssues from "./pages/NearbyIssues";
import Community from "./pages/Community";
import Notifications from "./pages/Notifications";
import AdminDashboard from "./pages/AdminDashboard";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";
import ManageComplaints from "./pages/ManageComplaints";
import ManageUsers from "./pages/ManageUsers";
import ManageDepartments from "./pages/ManageDepartments";
import ManageStaff from "./pages/ManageStaff";
import StaffDashboard from "./pages/StaffDashboard";
import StaffIssuesDetails from "./pages/StaffIssuesDetails";
import StaffProfile from "./pages/StaffProfile";
import UpdateProgress from "./pages/UpdateProgress";
import AssignedIssues from "./pages/AssignedIssues";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Signup />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Citizen Routes */}
        <Route
          path="/citizen-dashboard"
          element={<CitizenDashboard />}
        />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/my-issues" element={<MyIssues />} />
        <Route path="/issues/:id" element={<IssueDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/nearby-issues" element={<NearbyIssues />} />
        <Route path="/community" element={<Community />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route
          path="/admin/complaints"
          element={<ManageComplaints />}
        />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route
          path="/admin/departments"
          element={<ManageDepartments />}
        />
        <Route path="/admin/staff" element={<ManageStaff />} />

        {/* Staff Routes */}
        <Route
          path="/staff-dashboard"
          element={<StaffDashboard />}
        />
        <Route
          path="/staff/dashboard"
          element={<StaffDashboard />}
        />
        <Route
          path="/staff/assigned-issues"
          element={<AssignedIssues />}
        />
        <Route
          path="/staff/issues/:id"
          element={<StaffIssuesDetails />}
        />
        <Route path="/staff/profile" element={<StaffProfile />} />
        <Route
          path="/staff/update-progress/:id"
          element={<UpdateProgress />}
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <h2>Page Not Found</h2>
              <p>
                The page you are looking for does not exist.
              </p>
              <a href="/">Go to Home</a>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
