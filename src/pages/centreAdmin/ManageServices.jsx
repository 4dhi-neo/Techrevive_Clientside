import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  addCentreServiceApi,
  getCentreServicesApi,
} from "../../services/allApi";

function formatStatus(status) {
  if (!status) return "Unknown";

  return status.charAt(0).toUpperCase() + status.slice(1);
}

function ManageServices({ isDarkMode, onToggleTheme }) {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadServices() {
    try {
      const response = await getCentreServicesApi();
      setServices(response.data);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not load services. Please sign in as a center admin."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;

    const serviceData = {
      serviceName: form.serviceName.value,
      deviceType: form.deviceType.value,
      description: form.description.value,
    };

    try {
      const response = await addCentreServiceApi(serviceData);

      setSuccessMessage(response.data?.message || "Service added.");
      form.reset();
      await loadServices();
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not add the service."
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
            Manage services
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Add and manage the repair services offered by your center.
          </p>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Add a service</h2>

            <form className="mt-6" onSubmit={handleSubmit}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="serviceName"
              >
                Service name
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="serviceName"
                name="serviceName"
                type="text"
                placeholder="Enter the service name"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="deviceType"
              >
                Device type
              </label>
              <select
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="deviceType"
                name="deviceType"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Choose a device type
                </option>
                <option value="smartphone">Smartphone</option>
                <option value="laptop">Laptop</option>
                <option value="tablet">Tablet</option>
                <option value="other">Other</option>
              </select>

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="description"
              >
                Description
              </label>
              <textarea
                className="min-h-32 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="description"
                name="description"
                placeholder="Describe what this service covers"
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
                {isSubmitting ? "Adding service..." : "Add service"}
              </button>
            </form>
          </section>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Services offered</h2>

            {isLoading ? (
              <p className="mt-3 theme-muted">Loading services...</p>
            ) : services.length === 0 ? (
              <p className="mt-3 leading-7 theme-muted">
                No services have been added by this center yet.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {services.map((service) => (
                  <article
                    className="rounded-xl border p-4 theme-border"
                    key={service._id}
                  >
                    <h3 className="font-bold">{service.serviceName}</h3>
                    <p className="mt-1 text-sm theme-muted">
                      {formatStatus(service.deviceType)}
                    </p>
                    <p className="mt-2 leading-7 theme-muted">
                      {service.description}
                    </p>
                    <p className="mt-2 text-sm theme-muted">
                      {service.isActive ? "Active" : "Inactive"}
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

export default ManageServices;