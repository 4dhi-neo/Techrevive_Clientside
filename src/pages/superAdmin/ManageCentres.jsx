import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  addCentreApi,
  createCentreAdminApi,
  getCentresApi,
} from "../../services/allApi";

function ManageCentres({ isDarkMode, onToggleTheme }) {
  const [centres, setCentres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingCentre, setIsAddingCentre] = useState(false);
  const [savingAdminForCentre, setSavingAdminForCentre] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadCentres() {
    try {
      const response = await getCentresApi();
      setCentres(response.data);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not load service centers. Please sign in as a super admin."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCentres();
  }, []);

  async function handleAddCentre(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsAddingCentre(true);

    const form = event.currentTarget;

    const centreData = {
      centreName: form.centreName.value,
      contactEmail: form.centreEmail.value,
      contactPhone: form.centrePhone.value,
      address: form.centreAddress.value,
    };

    try {
      const response = await addCentreApi(centreData);

      setSuccessMessage(
        response.data?.message || "Service center created."
      );
      form.reset();
      await loadCentres();
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not create the service center."
      );
    } finally {
      setIsAddingCentre(false);
    }
  }

  async function handleCreateCentreAdmin(event, centreId) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setSavingAdminForCentre(centreId);

    const form = event.currentTarget;

    const adminData = {
      name: form.adminName.value,
      email: form.adminEmail.value,
      phone: form.adminPhone.value,
      password: form.adminPassword.value,
    };

    try {
      const response = await createCentreAdminApi(centreId, adminData);
      const newAdminId = response.data?.admin?.id;

      setCentres((currentCentres) =>
        currentCentres.map((centre) =>
          centre._id === centreId
            ? { ...centre, centreAdminId: newAdminId || "assigned" }
            : centre
        )
      );

      setSuccessMessage(
        response.data?.message || "Center-admin account created."
      );
      form.reset();
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not create the center-admin account."
      );
    } finally {
      setSavingAdminForCentre("");
    }
  }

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
            Manage service centers
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Add service centers and create the center-admin account for each
            center.
          </p>

          {errorMessage && (
            <p className="mt-6 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-3 text-sm text-green-600" role="status">
              {successMessage}
            </p>
          )}

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Add a service center</h2>

            <form className="mt-6" onSubmit={handleAddCentre}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="centreName"
              >
                Center name
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="centreName"
                name="centreName"
                type="text"
                placeholder="Enter the service center name"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="centreEmail"
              >
                Contact email
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="centreEmail"
                name="centreEmail"
                type="email"
                placeholder="center@example.com"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="centrePhone"
              >
                Contact phone
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="centrePhone"
                name="centrePhone"
                type="tel"
                placeholder="Enter a contact number"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="centreAddress"
              >
                Address
              </label>
              <textarea
                className="min-h-28 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="centreAddress"
                name="centreAddress"
                placeholder="Enter the service center address"
                required
              />

              <button
                className="mt-6 rounded-lg px-5 py-3 font-semibold theme-primary disabled:opacity-60"
                type="submit"
                disabled={isAddingCentre}
              >
                {isAddingCentre ? "Adding center..." : "Add service center"}
              </button>
            </form>
          </section>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Platform service centers</h2>

            {isLoading ? (
              <p className="mt-3 theme-muted">Loading service centers...</p>
            ) : centres.length === 0 ? (
              <p className="mt-3 leading-7 theme-muted">
                No service centers have been added yet.
              </p>
            ) : (
              <div className="mt-5 space-y-6">
                {centres.map((centre) => (
                  <article
                    className="rounded-xl border p-5 theme-border"
                    key={centre._id}
                  >
                    <h3 className="text-lg font-bold">{centre.centreName}</h3>
                    <p className="mt-1 text-sm theme-muted">
                      {centre.contactEmail}
                    </p>
                    <p className="mt-1 text-sm theme-muted">
                      {centre.contactPhone}
                    </p>
                    <p className="mt-2 text-sm theme-muted">
                      {centre.address}
                    </p>

                    {centre.centreAdminId ? (
                      <p className="mt-4 text-sm font-semibold">
                        Center admin assigned
                      </p>
                    ) : (
                      <form
                        className="mt-6 border-t pt-5 theme-border"
                        onSubmit={(event) =>
                          handleCreateCentreAdmin(event, centre._id)
                        }
                      >
                        <h4 className="font-bold">
                          Create center-admin account
                        </h4>

                        <label
                          className="mb-2 mt-4 block text-sm font-semibold"
                          htmlFor={`admin-name-${centre._id}`}
                        >
                          Admin name
                        </label>
                        <input
                          className="mb-4 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                          id={`admin-name-${centre._id}`}
                          name="adminName"
                          type="text"
                          required
                        />

                        <label
                          className="mb-2 block text-sm font-semibold"
                          htmlFor={`admin-email-${centre._id}`}
                        >
                          Admin email
                        </label>
                        <input
                          className="mb-4 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                          id={`admin-email-${centre._id}`}
                          name="adminEmail"
                          type="email"
                          required
                        />

                        <label
                          className="mb-2 block text-sm font-semibold"
                          htmlFor={`admin-phone-${centre._id}`}
                        >
                          Admin phone
                        </label>
                        <input
                          className="mb-4 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                          id={`admin-phone-${centre._id}`}
                          name="adminPhone"
                          type="tel"
                          required
                        />

                        <label
                          className="mb-2 block text-sm font-semibold"
                          htmlFor={`admin-password-${centre._id}`}
                        >
                          Temporary password
                        </label>
                        <input
                          className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                          id={`admin-password-${centre._id}`}
                          name="adminPassword"
                          type="password"
                          minLength="8"
                          required
                        />

                        <button
                          className="mt-5 rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                          type="submit"
                          disabled={savingAdminForCentre === centre._id}
                        >
                          {savingAdminForCentre === centre._id
                            ? "Creating account..."
                            : "Create center admin"}
                        </button>
                      </form>
                    )}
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

export default ManageCentres;