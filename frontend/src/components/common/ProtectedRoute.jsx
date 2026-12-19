
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ShieldAlert, LockKeyhole } from "lucide-react";
import Loader from "./Loader";
import Button from "./Button";
import "./ProtectedRoute.css";

function ProtectedRoute({
  user,
  isAuthenticated,
  loading = false,
  allowedRoles = [],
  children,
}) {
  const location = useLocation();

  if (loading) {
    return (
      <div className="protected-loading">
        <Loader
          text="Checking your authentication..."
          fullScreen
        />
      </div>
    );
  }

  const authenticated = isAuthenticated ?? Boolean(user);

  if (!authenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    return (
      <div className="protected-denied">
        <div className="protected-denied-card">
          <div className="protected-denied-icon">
            <ShieldAlert size={42} />
          </div>

          <h2>Access Denied!</h2>

          <p>
            You don't have permission to access this page.
            Please contact your administrator.
          </p>

          <Button
            variant="primary"
            onClick={() => window.location.assign("/")}
          >
            <LockKeyhole size={17} />
            Go to Home
          </Button>
        </div>
      </div>
    );
  }

  return children || <Outlet />;
}

export default ProtectedRoute;
