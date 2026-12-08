import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  approveRepairEstimateApi,
  createRepairPaymentApi,
  getRepairDetailsApi,
} from "../../services/allApi";

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function formatDate(dateValue) {
  if (!dateValue) return "Date unavailable";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString();
}

function RepairDetails({ isDarkMode, onToggleTheme }) {
  const { repairId } = useParams();

  const [repair, setRepair] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isApprovingEstimate, setIsApprovingEstimate] = useState(false);
  const [estimateError, setEstimateError] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    async function loadRepairDetails() {
      try {
        const response = await getRepairDetailsApi(repairId);
        setRepair(response.data);
      } catch (error) {
        const message = error.response?.data;

        setLoadError(
          typeof message === "string"
            ? message
            : "Could not load this repair. Please sign in again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadRepairDetails();
  }, [repairId]);

  async function handleApproveEstimate() {
    setIsApprovingEstimate(true);
    setEstimateError("");

    try {
      const response = await approveRepairEstimateApi(repairId);
      const updatedRepair = response.data?.repair;

      if (updatedRepair) {
        setRepair(updatedRepair);
      }
    } catch (error) {
      const message = error.response?.data;

      setEstimateError(
        typeof message === "string"
          ? message
          : "Could not approve the report and estimate. Please try again."
      );
    } finally {
      setIsApprovingEstimate(false);
    }
  }

  async function handlePayment() {
    setIsPaying(true);
    setPaymentError("");

    try {
      const response = await createRepairPaymentApi(repairId);
      const checkoutUrl = response.data?.checkoutUrl;

      if (!checkoutUrl) {
        setPaymentError("The server did not return a Stripe checkout link.");
        return;
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      const message = error.response?.data;

      setPaymentError(
        typeof message === "string"
          ? message
          : "Could not start payment. Please try again."
      );
    } finally {
      setIsPaying(false);
    }
  }

  const canPay =
    repair?.status === "completed" &&
    typeof repair.finalAmount === "number" &&
    repair.finalAmount > 0 &&
    repair.paymentStatus !== "paid";

  const estimateAmount =
    typeof repair?.estimateAmount === "number" ? repair.estimateAmount : null;
  const discountAmount = Number(repair?.discountAmount || 0);
  const displayedFinalAmount =
    typeof repair?.finalAmount === "number"
      ? repair.finalAmount
      : estimateAmount !== null
        ? Math.max(0, estimateAmount - discountAmount)
        : null;

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            className="text-sm font-semibold theme-muted hover:underline"
            to="/my-repairs"
          >
            ← Back to My Repairs
          </Link>

          {isLoading ? (
            <p className="mt-8 theme-muted">Loading repair details...</p>
          ) : loadError ? (
            <p className="mt-8 text-red-600" role="alert">
              {loadError}
            </p>
          ) : (
            <>
              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p
                    className="text-sm font-bold tracking-widest"
                    style={{ color: "var(--accent)" }}
                  >
                    REPAIR DETAILS
                  </p>

                  <h1 className="mt-2 text-4xl font-bold tracking-tight">
                    {repair.deviceModel}
                  </h1>

                  <p className="mt-3 theme-muted">
                    Request ID: {repair._id}
                  </p>
                </div>

                <span className="rounded-full border px-4 py-2 text-sm theme-border theme-muted">
                  {formatStatus(repair.status)}
                </span>
              </div>

              <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
                <h2 className="text-xl font-bold">Repair progress timeline</h2>

                {repair.statusHistory?.length > 0 ? (
                  <ol className="mt-6 space-y-5">
                    {repair.statusHistory.map((update, index) => (
                      <li
                        className="flex gap-4"
                        key={update._id || `${update.status}-${index}`}
                      >
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full theme-primary" />

                        <div>
                          <p className="font-semibold">
                            {formatStatus(update.status)}
                          </p>

                          <p className="mt-1 leading-6 theme-muted">
                            {update.message}
                          </p>

                          <p className="mt-1 text-sm theme-muted">
                            {formatDate(update.updatedAt)}
                            {update.updatedByRole &&
                              ` · Updated by ${formatStatus(update.updatedByRole)}`}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-3 leading-7 theme-muted">
                    No timeline updates were recorded for this repair yet.
                    Repairs created before the timeline feature was added may
                    not have earlier updates saved.
                  </p>
                )}

                <p className="mt-6 text-sm theme-muted">
                  Current status: {formatStatus(repair.status)}
                </p>
              </section>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border p-6 theme-border theme-surface">
                  <h2 className="text-xl font-bold">Device information</h2>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="theme-muted">Device type</dt>
                      <dd className="mt-1 font-semibold">
                        {formatStatus(repair.deviceType)}
                      </dd>
                    </div>

                    <div>
                      <dt className="theme-muted">Brand and model</dt>
                      <dd className="mt-1 font-semibold">
                        {repair.deviceModel}
                      </dd>
                    </div>
                  </dl>
                </section>

                <section className="rounded-2xl border p-6 theme-border theme-surface">
                  <h2 className="text-xl font-bold">Reported issue</h2>

                  <p className="mt-4 font-semibold">
                    {formatStatus(repair.issueType)}
                  </p>

                  <p className="mt-2 leading-7 theme-muted">
                    {repair.issueDescription}
                  </p>
                </section>
              </div>

              <section className="mt-6 rounded-2xl border p-6 theme-border theme-surface">
                <h2 className="text-xl font-bold">
                  Inspection report, estimate, and payment
                </h2>

                {repair.diagnosisReport && (
                  <div className="mt-5 rounded-xl p-5 theme-soft">
                    <h3 className="font-bold">Technician inspection report</h3>
                    <p className="mt-2 whitespace-pre-wrap leading-7 theme-muted">
                      {repair.diagnosisReport}
                    </p>
                  </div>
                )}

                {repair.estimateItems?.length > 0 && (
                  <div className="mt-5 overflow-x-auto">
                    <h3 className="mb-3 font-semibold">Estimate breakdown</h3>

                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b theme-border">
                          <th className="py-3 pr-3">Type</th>
                          <th className="py-3 pr-3">Description</th>
                          <th className="py-3 pr-3 text-right">Qty</th>
                          <th className="py-3 pr-3 text-right">Unit price</th>
                          <th className="py-3 text-right">Total</th>
                        </tr>
                      </thead>

                      <tbody>
                        {repair.estimateItems.map((item, index) => (
                          <tr
                            className="border-b theme-border"
                            key={item._id || `${item.description}-${index}`}
                          >
                            <td className="py-3 pr-3">
                              {formatStatus(item.category)}
                            </td>
                            <td className="py-3 pr-3">{item.description}</td>
                            <td className="py-3 pr-3 text-right">
                              {item.quantity}
                            </td>
                            <td className="py-3 pr-3 text-right">
                              ₹{Number(item.unitPrice).toFixed(2)}
                            </td>
                            <td className="py-3 text-right">
                              ₹{Number(item.lineTotal).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {estimateAmount !== null && (
                  <div className="mt-4 space-y-2">
                    <p>Estimate subtotal: ₹{estimateAmount.toFixed(2)}</p>
                    <p>Discount: −₹{discountAmount.toFixed(2)}</p>

                    {displayedFinalAmount !== null && (
                      <p className="pt-2 text-lg font-semibold">
                        Final amount: ₹{displayedFinalAmount.toFixed(2)}
                      </p>
                    )}
                  </div>
                )}

                {repair.status === "estimateSent" && (
                  <div className="mt-4">
                    <p className="text-sm theme-muted">
                      Review the inspection report and estimate. Approving them
                      allows the repair team to begin.
                    </p>

                    <button
                      className="mt-4 rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                      type="button"
                      onClick={handleApproveEstimate}
                      disabled={isApprovingEstimate}
                    >
                      {isApprovingEstimate
                        ? "Approving..."
                        : "Approve report and estimate"}
                    </button>
                  </div>
                )}

                {estimateError && (
                  <p className="mt-3 text-sm text-red-600" role="alert">
                    {estimateError}
                  </p>
                )}

                {estimateAmount === null && (
                  <p className="mt-5 leading-7 theme-muted">
                    The inspection report and estimate will appear here after
                    the center reviews your device.
                  </p>
                )}

                {canPay && (
                  <button
                    className="mt-5 rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                    type="button"
                    onClick={handlePayment}
                    disabled={isPaying}
                  >
                    {isPaying ? "Opening Stripe..." : "Pay Amount"}
                  </button>
                )}

                {repair.paymentStatus === "paid" && (
                  <p className="mt-4 font-semibold">
                    Payment received. Thank you.
                  </p>
                )}

                {repair.status !== "completed" && (
                  <p className="mt-4 text-sm theme-muted">
                    Payment becomes available after the repair is completed.
                  </p>
                )}

                {paymentError && (
                  <p className="mt-3 text-sm text-red-600" role="alert">
                    {paymentError}
                  </p>
                )}

                {repair.paymentStatus === "paid" && (
                  <Link
                    className="mt-5 inline-block rounded-lg border px-5 py-3 text-sm font-semibold theme-border theme-text"
                    to={`/customer/repair/${repairId}/bill`}
                  >
                    Preview printable bill
                  </Link>
                )}
              </section>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default RepairDetails;