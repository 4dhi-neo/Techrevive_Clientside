import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getMyRepairsApi } from "../../services/allApi";

function MyRepair({ isDarkMode, onToggleTheme }) {
  const [repairs, setRepairs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadRepairs() {
      try {
        const response = await getMyRepairsApi();
        setRepairs(response.data);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load your repair requests. Please sign in again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadRepairs();
  }, []);

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h1 className="text-4xl font-bold">My repairs</h1>
              <p className="mt-3 leading-7 theme-muted">
                View your repair requests and follow their progress here.
              </p>
            </div>

            <Link
              className="rounded-lg px-5 py-3 text-sm font-semibold no-underline theme-primary"
              to="/repair-request"
            >
              Request a repair
            </Link>
          </div>

          {isLoading ? (
            <p className="mt-10 text-center theme-muted">
              Loading your repair requests...
            </p>
          ) : errorMessage ? (
            <section className="mt-10 rounded-2xl border p-8 text-center theme-border theme-surface">
              <p className="text-red-600" role="alert">
                {errorMessage}
              </p>
            </section>
          ) : repairs.length === 0 ? (
            <section className="mt-10 rounded-2xl border p-8 text-center theme-border theme-surface md:p-12">
              <h2 className="text-2xl font-bold">
                You don’t have any repair requests yet
              </h2>

              <p className="mx-auto mt-3 max-w-lg leading-7 theme-muted">
                Submit a repair request and it will appear here.
              </p>
            </section>
          ) : (
            <section className="mt-10 space-y-4">
              {repairs.map((repair) => (
                <article
                  className="rounded-2xl border p-6 theme-border theme-surface"
                  key={repair._id}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold">
                        {repair.deviceModel || repair.deviceType}
                      </h2>

                      <p className="mt-2 text-sm theme-muted">
                        {repair.deviceType} · Request ID: {repair._id}
                      </p>

                      <p className="mt-2 text-sm theme-muted">
                        Repair status: {repair.status}
                      </p>

                      <p className="mt-2 text-sm theme-muted">
                        Payment status: {repair.paymentStatus || "unpaid"}
                      </p>

                      {typeof repair.finalAmount === "number" && (
                        <p className="mt-2 text-sm theme-muted">
                          Final amount: ₹{repair.finalAmount}
                        </p>
                      )}
                    </div>

                    <Link
                      className="font-semibold underline"
                      to={`/customer/repair/${repair._id}`}
                    >
                      View details
                    </Link>
                  </div>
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

export default MyRepair;