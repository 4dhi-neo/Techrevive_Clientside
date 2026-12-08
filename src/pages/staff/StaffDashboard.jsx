import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getAssignedRepairsApi } from "../../services/allApi";

function StaffDashboard({ isDarkMode, onToggleTheme }) {
  const [assignedRepairCount, setAssignedRepairCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadAssignedRepairs() {
      try {
        const response = await getAssignedRepairsApi();
        setAssignedRepairCount(response.data.length);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load your assigned repairs. Please sign in as staff."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadAssignedRepairs();
  }, []);

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            STAFF AREA
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Staff dashboard
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Review repair work assigned to you and keep each repair’s progress
            up to date.
          </p>

          <section className="mt-10 rounded-2xl border p-8 theme-border theme-surface md:p-10">
            <h2 className="text-2xl font-bold">Your assigned repairs</h2>

            <p className="mt-3 leading-7 theme-muted">
              {isLoading
                ? "Loading your assigned repairs..."
                : `You currently have ${assignedRepairCount} assigned repair${
                    assignedRepairCount === 1 ? "" : "s"
                  }.`}
            </p>

            {errorMessage && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {errorMessage}
              </p>
            )}

            <Link
              className="mt-6 inline-block rounded-lg px-5 py-3 font-semibold no-underline theme-primary"
              to="/staff/assigned-repairs"
            >
              View assigned repairs
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default StaffDashboard;