import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import RoleRoute from "./components/RoleRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Services from "./pages/Services";
import Register from "./pages/Register";
import Pnf from "./pages/Pnf";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import RepairRequest from "./pages/customer/RepairRequest";
import MyRepair from "./pages/customer/MyRepair";
import RepairDetails from "./pages/customer/RepairDetails";
import RepairBill from "./pages/customer/RepairBill";
import PaymentSuccess from "./pages/customer/PaymentSuccess";
import PaymentFailed from "./pages/customer/PaymentFailed";

import StaffDashboard from "./pages/staff/StaffDashboard";
import AssignedRepairs from "./pages/staff/AssignedRepairs";

import CentreDashboard from "./pages/centreAdmin/CentreDashboard";
import ManageServices from "./pages/centreAdmin/ManageServices";
import ManageStaff from "./pages/centreAdmin/ManageStaff";

import SuperAdminDashboard from "./pages/superAdmin/SuperAdminDashboard";
import ManageCentres from "./pages/superAdmin/ManageCentres";
import ManageUsers from "./pages/superAdmin/ManageUsers";
import ContactMessages from "./pages/superAdmin/ContactMessages";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  function toggleTheme() {
    const newMode = !isDarkMode;

    setIsDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  }

  return (
    <div className={`theme-root ${isDarkMode ? "theme-dark" : ""}`}>
      <Routes>
        {/* Home is available to visitors and customers */}
        <Route
          path="/"
          element={
            <RoleRoute allowedRoles={["customer"]} allowGuest>
              <Home
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* About and Contact are available to visitors and customers */}
        <Route
          path="/about"
          element={
            <RoleRoute allowedRoles={["customer"]} allowGuest>
              <About
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <RoleRoute allowedRoles={["customer"]} allowGuest>
              <Contact
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Sign-in, registration, and password-reset pages */}
        <Route
          path="/login"
          element={
            <Login
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
          }
        />

        <Route
          path="/register"
          element={
            <Register
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
          }
        />

        <Route
          path="/forgot-password"
          element={
            <ForgotPassword
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
          }
        />

        <Route
          path="/reset-password/:token"
          element={
            <ResetPassword
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
          }
        />

        {/* Profile is available to every signed-in role */}
        <Route
          path="/profile"
          element={
            <RoleRoute
              allowedRoles={[
                "customer",
                "staff",
                "centreAdmin",
                "superAdmin",
              ]}
            >
              <Profile
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Customer pages */}
        <Route
          path="/services"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <Services
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/repair-request"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <RepairRequest
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/my-repairs"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <MyRepair
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/customer/repair/:repairId"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <RepairDetails
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/customer/repair/:repairId/bill"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <RepairBill
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/payment/success"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <PaymentSuccess
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/payment/failed"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <PaymentFailed
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Staff pages */}
        <Route
          path="/staff/dashboard"
          element={
            <RoleRoute allowedRoles={["staff"]}>
              <StaffDashboard
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/staff/assigned-repairs"
          element={
            <RoleRoute allowedRoles={["staff"]}>
              <AssignedRepairs
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Centre-admin pages */}
        <Route
          path="/centre-admin/dashboard"
          element={
            <RoleRoute allowedRoles={["centreAdmin"]}>
              <CentreDashboard
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/centre-admin/manage-services"
          element={
            <RoleRoute allowedRoles={["centreAdmin"]}>
              <ManageServices
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/centre-admin/manage-staff"
          element={
            <RoleRoute allowedRoles={["centreAdmin"]}>
              <ManageStaff
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Super-admin pages */}
        <Route
          path="/super-admin/dashboard"
          element={
            <RoleRoute allowedRoles={["superAdmin"]}>
              <SuperAdminDashboard
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/super-admin/manage-centres"
          element={
            <RoleRoute allowedRoles={["superAdmin"]}>
              <ManageCentres
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/super-admin/manage-users"
          element={
            <RoleRoute allowedRoles={["superAdmin"]}>
              <ManageUsers
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        <Route
          path="/super-admin/contact-messages"
          element={
            <RoleRoute allowedRoles={["superAdmin"]}>
              <ContactMessages
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
              />
            </RoleRoute>
          }
        />

        {/* Page not found */}
        <Route
          path="*"
          element={
            <Pnf
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;