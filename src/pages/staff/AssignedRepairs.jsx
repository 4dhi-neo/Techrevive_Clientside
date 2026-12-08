import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getAssignedRepairsApi,
  submitRepairDiagnosisApi,
  updateRepairStatusApi,
} from "../../services/allApi";

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function AssignedRepairs({ isDarkMode, onToggleTheme }) {
  const [repairs, setRepairs] = useState([]);
  const [diagnosisByRepair, setDiagnosisByRepair] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [updatingRepairId, setUpdatingRepairId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function loadRepairs() {
      try {
        const response = await getAssignedRepairsApi();
        const assignedRepairs = response.data;

        setRepairs(assignedRepairs);

        const savedReports = {};
        assignedRepairs.forEach((repair) => {
          savedReports[repair._id] = repair.diagnosisReport || "";
        });
        setDiagnosisByRepair(savedReports);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load assigned repairs. Please sign in again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadRepairs();
  }, []);

  function updateRepairInList(updatedRepair) {
    setRepairs((currentRepairs) =>
      currentRepairs.map((repair) =>
        repair._id === updatedRepair._id ? updatedRepair : repair
      )
    );
  }

  async function handleDiagnosisSubmit(event, repairId) {
    event.preventDefault();
    setUpdatingRepairId(repairId);
    setErrorMessage("");
    setSuccessMessage("");

    const diagnosisReport = diagnosisByRepair[repairId]?.trim();

    if (!diagnosisReport) {
      setErrorMessage("Enter the technician's inspection report first.");
      setUpdatingRepairId("");
      return;
    }

    try {
      const response = await submitRepairDiagnosisApi(
        repairId,
        diagnosisReport
      );
      const updatedRepair = response.data?.repair;

      if (updatedRepair) {
        updateRepairInList(updatedRepair);
      }

      setSuccessMessage(
        response.data?.message || "Inspection report saved."
      );
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not save the inspection report."
      );
    } finally {
      setUpdatingRepairId("");
    }
  }

  async function handleStatusUpdate(repairId, newStatus) {
    setUpdatingRepairId(repairId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await updateRepairStatusApi(repairId, newStatus);
      const updatedRepair = response.data?.repair;

      if (updatedRepair) {
        updateRepairInList(updatedRepair);
      }

      setSuccessMessage(response.data?.message || "Repair status updated.");
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not update the repair status."
      );
    } finally {
      setUpdatingRepairId("");
    }
  }

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            className="text-sm font-semibold theme-muted hover:underline"
            to="/staff/dashboard"
          >
            ← Back to Staff Dashboard
          </Link>

          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Assigned repairs
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Inspect assigned devices, record your diagnosis, and keep repair
            progress up to date.
          </p>

          {errorMessage && (
            <p className="mt-6 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-6 text-sm text-green-600" role="status">
              {successMessage}
            </p>
          )}

          {isLoading ? (
            <p className="mt-8 theme-muted">Loading assigned repairs...</p>
          ) : repairs.length === 0 ? (
            <section className="mt-8 rounded-2xl border p-8 text-center theme-border theme-surface md:p-12">
              <h2 className="text-2xl font-bold">
                No repairs are assigned to you yet
              </h2>

              <p className="mx-auto mt-3 max-w-lg leading-7 theme-muted">
                When a repair is assigned to your account, it will appear here.
              </p>
            </section>
          ) : (
            <section className="mt-8 space-y-4">
              {repairs.map((repair) => (
                <article
                  className="rounded-2xl border p-6 theme-border theme-surface"
                  key={repair._id}
                >
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="w-full">
                      <h2 className="text-xl font-bold">
                        {repair.deviceModel}
                      </h2>

                      <p className="mt-2 text-sm theme-muted">
                        {formatStatus(repair.deviceType)} ·{" "}
                        {repair.requestSource === "walkIn"
                          ? "Walk-in"
                          : "Online request"}{" "}
                        · Request ID: {repair._id}
                      </p>

                      <p className="mt-2 text-sm">
                        Customer-reported issue: {formatStatus(repair.issueType)}
                      </p>

                      <p className="mt-2 leading-7 theme-muted">
                        {repair.issueDescription}
                      </p>

                      <p className="mt-3 text-sm font-semibold">
                        Status: {formatStatus(repair.status)}
                      </p>

                      {repair.status === "underReview" && (
                        <form
                          className="mt-5 border-t pt-5 theme-border"
                          onSubmit={(event) =>
                            handleDiagnosisSubmit(event, repair._id)
                          }
                        >
                          <label
                            className="block text-sm font-semibold"
                            htmlFor={`diagnosis-${repair._id}`}
                          >
                            Technician inspection report
                          </label>

                          <p className="mt-1 text-sm theme-muted">
                            Record what you found during inspection. The center
                            admin can use this report to prepare the estimate.
                          </p>

                          <textarea
                            className="mt-3 min-h-32 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                            id={`diagnosis-${repair._id}`}
                            value={diagnosisByRepair[repair._id] ?? ""}
                            onChange={(event) =>
                              setDiagnosisByRepair((currentReports) => ({
                                ...currentReports,
                                [repair._id]: event.target.value,
                              }))
                            }
                            placeholder="Describe the technical issue found and the recommended repair."
                            required
                          />

                          <button
                            className="mt-3 rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                            type="submit"
                            disabled={updatingRepairId === repair._id}
                          >
                            {updatingRepairId === repair._id
                              ? "Saving report..."
                              : "Save inspection report"}
                          </button>
                        </form>
                      )}

                      {repair.diagnosisReport && (
                        <div className="mt-4 rounded-lg p-4 theme-soft">
                          <h3 className="font-semibold">
                            Saved inspection report
                          </h3>
                          <p className="mt-2 whitespace-pre-wrap leading-7 theme-muted">
                            {repair.diagnosisReport}
                          </p>
                        </div>
                      )}

                      {typeof repair.estimateAmount === "number" && (
                        <p className="mt-4 text-sm theme-muted">
                          Estimate subtotal: ₹{repair.estimateAmount.toFixed(2)}
                        </p>
                      )}

                      {typeof repair.discountAmount === "number" &&
                        repair.discountAmount > 0 && (
                          <p className="mt-2 text-sm theme-muted">
                            Discount: −₹{repair.discountAmount.toFixed(2)}
                          </p>
                        )}

                      {typeof repair.finalAmount === "number" && (
                        <p className="mt-2 text-sm font-semibold">
                          Final amount: ₹{repair.finalAmount.toFixed(2)}
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap gap-3">
                        {repair.status === "estimateApproved" && (
                          <button
                            className="rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                            type="button"
                            onClick={() =>
                              handleStatusUpdate(repair._id, "inProgress")
                            }
                            disabled={updatingRepairId === repair._id}
                          >
                            {updatingRepairId === repair._id
                              ? "Updating..."
                              : "Start repair"}
                          </button>
                        )}

                        {repair.status === "inProgress" && (
                          <button
                            className="rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                            type="button"
                            onClick={() =>
                              handleStatusUpdate(repair._id, "completed")
                            }
                            disabled={updatingRepairId === repair._id}
                          >
                            {updatingRepairId === repair._id
                              ? "Updating..."
                              : "Mark completed"}
                          </button>
                        )}
                      </div>
                    </div>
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

export default AssignedRepairs;