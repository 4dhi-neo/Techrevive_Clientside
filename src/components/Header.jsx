import { Link, useNavigate } from "react-router-dom";

function Header({ isDarkMode, onToggleTheme }) {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");
  const userType = sessionStorage.getItem("userType");

  const dashboardLinks = {
    customer: { path: "/my-repairs", label: "My repairs" },
    staff: { path: "/staff/dashboard", label: "Staff dashboard" },
    centreAdmin: {
      path: "/centre-admin/dashboard",
      label: "Center dashboard",
    },
    superAdmin: {
      path: "/super-admin/dashboard",
      label: "Super admin",
    },
  };

  const dashboardLink = dashboardLinks[userType];

  let logoPath = "/";

  if (token && userType !== "customer") {
    logoPath = dashboardLink ? dashboardLink.path : "/login";
  }

  function handleSignOut() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userType");
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b theme-surface theme-border">
      <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-wrap items-center justify-between gap-4 py-4">
        <Link
          className="flex items-center gap-3 no-underline"
          to={logoPath}
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl text-xl font-bold ">
            <img src="/tech.png" alt="" />
          </span>

          <span className="text-lg font-bold theme-text">
            TechRevive
            <span className="block text-xs font-normal theme-muted">
              Gadget repair made clear
            </span>
          </span>
        </Link>

        <nav className="order-3 flex w-full flex-wrap items-center gap-6 text-sm md:order-2 md:w-auto">
          {(!token || userType === "customer") && (
            <>
              <Link
                className="no-underline theme-muted hover:underline"
                to="/"
              >
                Home
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/about"
              >
                About
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/contact"
              >
                Contact
              </Link>
            </>
          )}

          {token && (
            <Link
              className="no-underline theme-muted hover:underline"
              to="/profile"
            >
              My profile
            </Link>
          )}

          {userType === "customer" && (
            <>
              <Link
                className="no-underline theme-muted hover:underline"
                to="/services"
              >
                Services
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/repair-request"
              >
                Request a repair
              </Link>
            </>
          )}

          {userType === "staff" && (
            <Link
              className="no-underline theme-muted hover:underline"
              to="/staff/assigned-repairs"
            >
              Assigned repairs
            </Link>
          )}

          {userType === "centreAdmin" && (
            <>
              <Link
                className="no-underline theme-muted hover:underline"
                to="/centre-admin/manage-services"
              >
                Manage services
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/centre-admin/manage-staff"
              >
                Manage staff
              </Link>
            </>
          )}

          {userType === "superAdmin" && (
            <>
              <Link
                className="no-underline theme-muted hover:underline"
                to="/super-admin/manage-centres"
              >
                Manage centres
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/super-admin/manage-users"
              >
                Manage users
              </Link>

              <Link
                className="no-underline theme-muted hover:underline"
                to="/super-admin/contact-messages"
              >
                Contact inbox
              </Link>
            </>
          )}
        </nav>

        <div className="order-2 flex items-center gap-2 md:order-3">
          <button
            className="rounded-lg border px-3 py-2 text-sm theme-border theme-text"
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDarkMode}
          >
            {isDarkMode ? "☀ Light" : "☾ Dark"}
          </button>

          {dashboardLink && (
            <Link
              className="rounded-lg px-3 py-2 text-sm font-semibold no-underline theme-primary"
              to={dashboardLink.path}
            >
              {dashboardLink.label}
            </Link>
          )}

          {!token && (
            <Link
              className="rounded-lg px-3 py-2 text-sm font-semibold no-underline theme-primary"
              to="/login"
            >
              Sign in
            </Link>
          )}

          {token && (
            <button
              className="rounded-lg border px-3 py-2 text-sm theme-border theme-text"
              type="button"
              onClick={handleSignOut}
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;