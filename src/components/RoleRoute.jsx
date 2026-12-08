import { Navigate } from "react-router-dom";

function RoleRoute({ allowedRoles, children, allowGuest = false }) {
  const token = sessionStorage.getItem("token");
  const userType = sessionStorage.getItem("userType");

  const dashboardPaths = {
    customer: "/",
    staff: "/staff/dashboard",
    centreAdmin: "/centre-admin/dashboard",
    superAdmin: "/super-admin/dashboard",
  };

  if (!token) {
    return allowGuest ? children : <Navigate to="/login" replace />;
  }

  if (!userType) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(userType)) {
    return (
      <Navigate
        to={dashboardPaths[userType] || "/login"}
        replace
      />
    );
  }

  return children;
}

export default RoleRoute;