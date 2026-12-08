import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  addCentreStaffApi,
  getCentreStaffApi,
} from "../../services/allApi";

function ManageStaff({ isDarkMode, onToggleTheme }) {
  const [staffMembers, setStaffMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadStaff() {
    try {
      const response = await getCentreStaffApi();
      setStaffMembers(response.data);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not load staff. Sign in with a center-admin account."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadStaff();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;

    const staffData = {
      name: form.staffName.value,
      email: form.staffEmail.value,
      phone: form.staffPhone.value,
      password: form.staffPassword.value,
    };

    try {
      const response = await addCentreStaffApi(staffData);

      setSuccessMessage(
        response.data?.message || "Staff account created."
      );
      form.reset();
      await loadStaff();
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not create the staff account."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            className="text-sm font-semibold theme-muted hover:underline"
            to="/centre-admin/dashboard"
          >
            ← Back to Center Dashboard
          </Link>

          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Manage staff
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Add staff members to your service center and manage their access.
          </p>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Add a staff member</h2>

            <form className="mt-6" onSubmit={handleSubmit}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="staffName"
              >
                Staff member name
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="staffName"
                name="staffName"
                type="text"
                placeholder="Enter their name"
                autoComplete="name"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="staffEmail"
              >
                Email address
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="staffEmail"
                name="staffEmail"
                type="email"
                placeholder="staff@example.com"
                autoComplete="email"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="staffPhone"
              >
                Phone number
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="staffPhone"
                name="staffPhone"
                type="tel"
                placeholder="Staff phone number"
                autoComplete="tel"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="staffPassword"
              >
                Temporary password
              </label>
              <input
                className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="staffPassword"
                name="staffPassword"
                type="password"
                placeholder="At least 8 characters"
                autoComplete="new-password"
                minLength="8"
                required
              />

              {errorMessage && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {errorMessage}
                </p>
              )}

              {successMessage && (
                <p className="mt-4 text-sm text-green-600" role="status">
                  {successMessage}
                </p>
              )}

              <button
                className="mt-6 rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Adding staff..." : "Add staff member"}
              </button>
            </form>
          </section>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Center staff</h2>

            {isLoading ? (
              <p className="mt-3 theme-muted">Loading staff...</p>
            ) : staffMembers.length === 0 ? (
              <p className="mt-3 leading-7 theme-muted">
                No staff members are linked to this center yet.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {staffMembers.map((staff) => (
                  <article
                    className="rounded-xl border p-4 theme-border"
                    key={staff._id}
                  >
                    <h3 className="font-bold">{staff.username}</h3>
                    <p className="mt-1 text-sm theme-muted">{staff.email}</p>
                    <p className="mt-1 text-sm theme-muted">{staff.phone}</p>
                    <p className="mt-2 break-all text-xs theme-muted">
                      Staff ID: {staff._id}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ManageStaff;