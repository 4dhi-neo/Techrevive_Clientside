import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getActiveServicesApi } from "../services/allApi";

function formatStatus(value) {
  if (!value) return "Other";

  return value.charAt(0).toUpperCase() + value.slice(1);
}

function Services({ isDarkMode, onToggleTheme }) {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await getActiveServicesApi();
        setServices(response.data);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load services right now."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main>
        <section className="theme-soft px-5 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <p
              className="mb-3 text-sm font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              OUR REPAIR SERVICES
            </p>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
              Practical repairs for the devices you rely on
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 theme-muted">
              See the services offered by TechRevive centers. Submit a repair
              request and review the estimate before work begins.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14 md:py-20">
          {isLoading ? (
            <p className="text-center theme-muted">Loading services...</p>
          ) : errorMessage ? (
            <p className="text-center text-red-600" role="alert">
              {errorMessage}
            </p>
          ) : services.length === 0 ? (
            <div className="rounded-2xl border p-8 text-center theme-border theme-surface">
              <h2 className="text-2xl font-bold">
                No services are listed yet
              </h2>
              <p className="mt-3 theme-muted">
                Check back after a service center adds its repair services.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service) => (
                <article
                  className="rounded-2xl border p-6 theme-border theme-surface"
                  key={service._id}
                >
                  <p className="text-sm font-semibold theme-muted">
                    {formatStatus(service.deviceType)}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {service.serviceName}
                  </h2>

                  <p className="mt-3 leading-7 theme-muted">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="theme-soft px-5 py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold">
              What happens after you request a repair?
            </h2>

            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  1
                </span>
                <h3 className="mt-3 font-bold">Describe the issue</h3>
                <p className="mt-2 text-sm leading-6 theme-muted">
                  Tell us what device needs attention and what is wrong.
                </p>
              </li>

              <li>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  2
                </span>
                <h3 className="mt-3 font-bold">Review the estimate</h3>
                <p className="mt-2 text-sm leading-6 theme-muted">
                  Check the proposed repair and cost before approving the work.
                </p>
              </li>

              <li>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  3
                </span>
                <h3 className="mt-3 font-bold">Follow the progress</h3>
                <p className="mt-2 text-sm leading-6 theme-muted">
                  Check updates as the repair moves through its stages.
                </p>
              </li>

              <li>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  4
                </span>
                <h3 className="mt-3 font-bold">Collect your device</h3>
                <p className="mt-2 text-sm leading-6 theme-muted">
                  Review the completed repair and get a printable bill.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14 md:py-16">
          <div className="rounded-2xl border p-8 theme-surface theme-border">
            <h2 className="text-2xl font-bold">Ready to request a repair?</h2>
            <p className="mt-3 theme-muted">
              Sign in or create an account to get started with your device.
            </p>
            <Link
              to="/login"
              className="mt-5 inline-block rounded-lg px-5 py-3 text-sm font-semibold no-underline theme-primary"
            >
              Continue to sign in
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Services;