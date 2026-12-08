import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getCentresApi,
  getPlatformUsersApi,
} from "../../services/allApi";

function SuperAdminDashboard({ isDarkMode, onToggleTheme }) {
  const [centres, setCentres] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        const [centresResponse, usersResponse] = await Promise.all([
          getCentresApi(),
          getPlatformUsersApi(),
        ]);

        setCentres(centresResponse.data);
        setUsers(usersResponse.data);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load the platform summary. Please sign in as a super admin."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadSummary();
  }, []);

  const userCounts = users.reduce(
    (counts, user) => {
      counts[user.userType] = (counts[user.userType] || 0) + 1;
      return counts;
    },
    {}
  );

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            PLATFORM ADMINISTRATION
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Super admin dashboard
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Manage TechRevive across its service centers, accounts, and
            platform settings.
          </p>

          {errorMessage && (
            <p className="mt-6 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Link
              className="block rounded-2xl border p-6 no-underline theme-border theme-surface"
              to="/super-admin/manage-centres"
            >
              <h2 className="text-xl font-bold theme-text">Service centers</h2>

              <p className="mt-3 text-3xl font-bold">
                {isLoading ? "…" : centres.length}
              </p>

              <p className="mt-2 leading-7 theme-muted">
                Add service centers and create their center-admin accounts.
              </p>
            </Link>

            <Link
              className="block rounded-2xl border p-6 no-underline theme-border theme-surface"
              to="/super-admin/manage-users"
            >
              <h2 className="text-xl font-bold theme-text">
                Accounts and roles
              </h2>

              <p className="mt-3 text-3xl font-bold">
                {isLoading ? "…" : users.length}
              </p>

              <p className="mt-2 leading-7 theme-muted">
                Search platform accounts and review their roles.
              </p>
            </Link>

            <section className="rounded-2xl border p-6 theme-border theme-surface md:col-span-2">
              <h2 className="text-xl font-bold">Accounts by role</h2>

              {isLoading ? (
                <p className="mt-3 theme-muted">Loading account totals...</p>
              ) : (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <p className="rounded-xl border p-4 theme-border">
                    Customers: <strong>{userCounts.customer || 0}</strong>
                  </p>
                  <p className="rounded-xl border p-4 theme-border">
                    Staff: <strong>{userCounts.staff || 0}</strong>
                  </p>
                  <p className="rounded-xl border p-4 theme-border">
                    Center admins:{" "}
                    <strong>{userCounts.centreAdmin || 0}</strong>
                  </p>
                  <p className="rounded-xl border p-4 theme-border">
                    Super admins:{" "}
                    <strong>{userCounts.superAdmin || 0}</strong>
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default SuperAdminDashboard;