import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getRepairDetailsApi } from "../../services/allApi";

function RepairBill({ isDarkMode, onToggleTheme }) {
  const { repairId } = useParams();
  const [repair, setRepair] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadRepair() {
      try {
        const response = await getRepairDetailsApi(repairId);
        setRepair(response.data);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load this bill. Please sign in again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadRepair();
  }, [repairId]);

  function handlePrint() {
    window.print();
  }

  function formatStatus(status) {
    if (!status) return "Not available";

    return status
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (letter) => letter.toUpperCase());
  }

  function formatMoney(amount) {
    return `₹${Number(amount).toFixed(2)}`;
  }

  const estimateSubtotal =
    typeof repair?.estimateAmount === "number"
      ? repair.estimateAmount
      : repair?.estimateItems?.length
        ? repair.estimateItems.reduce(
            (total, item) => total + Number(item.lineTotal || 0),
            0
          )
        : typeof repair?.finalAmount === "number"
          ? repair.finalAmount
          : 0;

  const discountAmount = Number(repair?.discountAmount || 0);

  const finalAmount =
    typeof repair?.finalAmount === "number"
      ? repair.finalAmount
      : Math.max(0, estimateSubtotal - discountAmount);

  return (
    <>
      <div className="print-hide">
        <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
      </div>

      <main className="min-h-[70vh] px-5 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print-hide">
            <Link
              className="text-sm font-semibold theme-muted hover:underline"
              to={`/customer/repair/${repairId}`}
            >
              ← Back to repair details
            </Link>

            {repair?.paymentStatus === "paid" && (
              <button
                className="rounded-lg px-5 py-3 font-semibold theme-primary"
                type="button"
                onClick={handlePrint}
              >
                Print bill
              </button>
            )}
          </div>

          {isLoading ? (
            <p className="theme-muted">Loading bill...</p>
          ) : errorMessage ? (
            <p className="text-red-600" role="alert">
              {errorMessage}
            </p>
          ) : repair.paymentStatus !== "paid" ? (
            <section className="rounded-2xl border p-8 theme-border theme-surface">
              <h1 className="text-2xl font-bold">Bill not available yet</h1>
              <p className="mt-3 leading-7 theme-muted">
                The bill will be available after Stripe confirms your payment.
              </p>
            </section>
          ) : (
            <>
              <section className="bill-print-area rounded-2xl border p-6 theme-border theme-surface md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-6 border-b pb-6 theme-border">
                  <div>
                    <p
                      className="text-sm font-bold tracking-widest"
                      style={{ color: "var(--accent)" }}
                    >
                      TECHREVIVE
                    </p>
                    <h1 className="mt-2 text-3xl font-bold">Repair bill</h1>
                    <p className="mt-2 text-sm theme-muted">
                      Bill for repair service
                    </p>
                  </div>

                  <div className="text-sm">
                    <p>
                      <span className="theme-muted">Bill number:</span>{" "}
                      {repair._id}
                    </p>
                    <p className="mt-2">
                      <span className="theme-muted">Date:</span>{" "}
                      {repair.createdAt
                        ? new Date(repair.createdAt).toLocaleDateString()
                        : "Not available"}
                    </p>
                    <p className="mt-2">
                      <span className="theme-muted">Repair request:</span>{" "}
                      {repair._id}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 border-b py-6 theme-border sm:grid-cols-2">
                  <div>
                    <h2 className="font-bold">Customer contact</h2>
                    <p className="mt-2 text-sm theme-muted">
                      {repair.contactPhone || "Not available"}
                    </p>
                  </div>

                  <div>
                    <h2 className="font-bold">Device</h2>
                    <p className="mt-2 text-sm theme-muted">
                      {formatStatus(repair.deviceType)} — {repair.deviceModel}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto py-6">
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
                      {repair.estimateItems?.length > 0 ? (
                        repair.estimateItems.map((item, index) => (
                          <tr
                            className="border-b theme-border"
                            key={item._id || `${item.description}-${index}`}
                          >
                            <td className="py-4 pr-3">
                              {formatStatus(item.category)}
                            </td>
                            <td className="py-4 pr-3">{item.description}</td>
                            <td className="py-4 pr-3 text-right">
                              {item.quantity}
                            </td>
                            <td className="py-4 pr-3 text-right">
                              {formatMoney(item.unitPrice)}
                            </td>
                            <td className="py-4 text-right">
                              {formatMoney(item.lineTotal)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr className="border-b theme-border">
                          <td className="py-4 pr-3">Repair</td>
                          <td className="py-4 pr-3">
                            Repair service — {formatStatus(repair.issueType)}
                          </td>
                          <td className="py-4 pr-3 text-right">1</td>
                          <td className="py-4 pr-3 text-right">
                            {formatMoney(estimateSubtotal)}
                          </td>
                          <td className="py-4 text-right">
                            {formatMoney(estimateSubtotal)}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="ml-auto max-w-xs space-y-3 border-b pb-6 text-sm theme-border">
                  <p className="flex justify-between">
                    <span className="theme-muted">Estimate subtotal</span>
                    <span>{formatMoney(estimateSubtotal)}</span>
                  </p>

                  <p className="flex justify-between">
                    <span className="theme-muted">Discount</span>
                    <span>−{formatMoney(discountAmount)}</span>
                  </p>

                  <p className="flex justify-between border-t pt-3 text-base font-bold theme-border">
                    <span>Total paid</span>
                    <span>{formatMoney(finalAmount)}</span>
                  </p>
                </div>

                <div className="pt-6">
                  <h2 className="font-bold">Payment status</h2>
                  <p className="mt-2 text-sm theme-muted">Payment Received</p>
                </div>
              </section>

              <p className="mt-4 text-center text-sm theme-muted print-hide">
                Use “Print bill” to print or save this bill as a PDF.
              </p>
            </>
          )}
        </div>
      </main>

      <div className="print-hide">
        <Footer />
      </div>
    </>
  );
}

export default RepairBill;