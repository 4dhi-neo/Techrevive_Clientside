import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getPlatformUsersApi } from "../../services/allApi";

function formatRole(role) {
  if (!role) return "Unknown";

  return role
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function ManageUsers({ isDarkMode, onToggleTheme }) {
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await getPlatformUsersApi();
        setUsers(response.data);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load users. Please sign in as a super admin."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const search = searchText.toLowerCase();

    const matchesSearch =
      user.username?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search);

    const matchesRole = !selectedRole || user.userType === selectedRole;

    return matchesSearch && matchesRole;
  });

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            className="text-sm font-semibold theme-muted hover:underline"
            to="/super-admin/dashboard"
          >
            ← Back to Super Admin Dashboard
          </Link>

          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Manage users
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Find platform accounts and review their role and center access.
          </p>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="searchUser"
                >
                  Search users
                </label>
                <input
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="searchUser"
                  name="searchUser"
                  type="search"
                  placeholder="Search by name or email"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                />
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="filterRole"
                >
                  Filter by role
                </label>
                <select
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="filterRole"
                  name="filterRole"
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                >
                  <option value="">All roles</option>
                  <option value="customer">Customer</option>
                  <option value="staff">Staff</option>
                  <option value="centreAdmin">Service center admin</option>
                  <option value="superAdmin">Super admin</option>
                </select>
              </div>
            </div>
          </section>

          {errorMessage && (
            <p className="mt-6 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          {isLoading ? (
            <p className="mt-8 theme-muted">Loading platform users...</p>
          ) : filteredUsers.length === 0 ? (
            <section className="mt-6 rounded-2xl border p-8 text-center theme-border theme-surface md:p-12">
              <h2 className="text-2xl font-bold">No users found</h2>
              <p className="mx-auto mt-3 max-w-lg leading-7 theme-muted">
                No accounts match the search or role filter.
              </p>
            </section>
          ) : (
            <section className="mt-6 space-y-4">
              {filteredUsers.map((user) => (
                <article
                  className="rounded-2xl border p-6 theme-border theme-surface"
                  key={user._id}
                >
                  <h2 className="text-xl font-bold">{user.username}</h2>
                  <p className="mt-2 text-sm theme-muted">{user.email}</p>
                  <p className="mt-1 text-sm theme-muted">{user.phone}</p>

                  <p className="mt-3 text-sm">
                    Role: {formatRole(user.userType)}
                  </p>

                  {user.centreId && (
                    <p className="mt-2 break-all text-xs theme-muted">
                      Center ID: {user.centreId}
                    </p>
                  )}
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ManageUsers;