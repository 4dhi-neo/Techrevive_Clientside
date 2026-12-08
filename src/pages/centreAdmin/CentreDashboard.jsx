import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  assignRepairToStaffApi,
  createWalkInRepairApi,
  getCentreRepairRequestsApi,
  getCentreStaffApi,
  setRepairEstimateApi,
} from "../../services/allApi";

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function createEmptyEstimateItem() {
  return {
    category: "part",
    description: "",
    quantity: 1,
    unitPrice: "",
  };
}

function CentreDashboard({ isDarkMode, onToggleTheme }) {
  const [repairs, setRepairs] = useState([]);
  const [staffMembers, setStaffMembers] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState({});
  const [estimateItemsByRepair, setEstimateItemsByRepair] = useState({});
  const [discountByRepair, setDiscountByRepair] = useState({});
  const [diagnosisByRepair, setDiagnosisByRepair] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatingWalkIn, setIsCreatingWalkIn] = useState(false);
  const [savingRepairId, setSavingRepairId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [repairsResponse, staffResponse] = await Promise.all([
          getCentreRepairRequestsApi(),
          getCentreStaffApi(),
        ]);

        const loadedRepairs = repairsResponse.data;

        setRepairs(loadedRepairs);
        setStaffMembers(staffResponse.data);

        const savedEstimateItems = {};
        const savedDiscounts = {};
        const savedDiagnosisReports = {};

        loadedRepairs.forEach((repair) => {
          if (repair.estimateItems && repair.estimateItems.length > 0) {
            savedEstimateItems[repair._id] = repair.estimateItems.map(
              (item) => ({
                category: item.category,
                description: item.description,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
              })
            );
          }

          savedDiscounts[repair._id] = repair.discountAmount || 0;
          savedDiagnosisReports[repair._id] = repair.diagnosisReport || "";
        });

        setEstimateItemsByRepair(savedEstimateItems);
        setDiscountByRepair(savedDiscounts);
        setDiagnosisByRepair(savedDiagnosisReports);
      } catch (error) {
        const message = error.response?.data;

        setErrorMessage(
          typeof message === "string"
            ? message
            : "Could not load center requests and staff. Please sign in again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  function updateRepairInList(updatedRepair) {
    setRepairs((currentRepairs) =>
      currentRepairs.map((repair) =>
        repair._id === updatedRepair._id ? updatedRepair : repair
      )
    );
  }

  function getItemsForRepair(repairId) {
    return estimateItemsByRepair[repairId] || [createEmptyEstimateItem()];
  }

  function updateEstimateItem(repairId, itemIndex, field, value) {
    setEstimateItemsByRepair((currentItemsByRepair) => {
      const currentItems =
        currentItemsByRepair[repairId] || [createEmptyEstimateItem()];

      const updatedItems = currentItems.map((item, index) =>
        index === itemIndex ? { ...item, [field]: value } : item
      );

      return {
        ...currentItemsByRepair,
        [repairId]: updatedItems,
      };
    });
  }

  function addEstimateItem(repairId) {
    setEstimateItemsByRepair((currentItemsByRepair) => {
      const currentItems =
        currentItemsByRepair[repairId] || [createEmptyEstimateItem()];

      return {
        ...currentItemsByRepair,
        [repairId]: [...currentItems, createEmptyEstimateItem()],
      };
    });
  }

  function removeEstimateItem(repairId, itemIndex) {
    setEstimateItemsByRepair((currentItemsByRepair) => {
      const currentItems =
        currentItemsByRepair[repairId] || [createEmptyEstimateItem()];

      if (currentItems.length <= 1) {
        return currentItemsByRepair;
      }

      return {
        ...currentItemsByRepair,
        [repairId]: currentItems.filter((_, index) => index !== itemIndex),
      };
    });
  }

  async function handleWalkInSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const form = event.currentTarget;

    const walkInData = {
      customerEmail: form.customerEmail.value.trim(),
      deviceType: form.deviceType.value,
      deviceModel: form.deviceModel.value.trim(),
      issueType: form.issueType.value,
      issueDescription: form.issueDescription.value.trim(),
      contactPhone: form.contactPhone.value.trim(),
    };

    setIsCreatingWalkIn(true);

    try {
      const response = await createWalkInRepairApi(walkInData);
      const newRepair = response.data?.repair;

      if (newRepair) {
        setRepairs((currentRepairs) => [newRepair, ...currentRepairs]);
        setDiscountByRepair((currentDiscounts) => ({
          ...currentDiscounts,
          [newRepair._id]: 0,
        }));
        setDiagnosisByRepair((currentReports) => ({
          ...currentReports,
          [newRepair._id]: "",
        }));
        setSuccessMessage(response.data?.message || "Walk-in repair recorded.");
        form.reset();
      } else {
        setErrorMessage("The server did not return the new repair record.");
      }
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not record this walk-in repair."
      );
    } finally {
      setIsCreatingWalkIn(false);
    }
  }

  async function handleAssignStaff(event, repairId) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setSavingRepairId(repairId);

    const staffId = selectedStaff[repairId];

    if (!staffId) {
      setErrorMessage("Choose a staff member first.");
      setSavingRepairId("");
      return;
    }

    try {
      const response = await assignRepairToStaffApi(repairId, staffId);

      if (response.data?.repair) {
        updateRepairInList(response.data.repair);
      }

      setSuccessMessage(response.data?.message || "Repair assigned to staff.");
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not assign this repair."
      );
    } finally {
      setSavingRepairId("");
    }
  }

  async function handleSetEstimate(event, repairId) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const diagnosisReport = diagnosisByRepair[repairId]?.trim();

    if (!diagnosisReport) {
      setErrorMessage("Enter the inspection report before sending the estimate.");
      return;
    }

    const enteredItems = getItemsForRepair(repairId);

    const hasInvalidItem = enteredItems.some((item) => {
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      return (
        !item.description.trim() ||
        !Number.isFinite(quantity) ||
        quantity <= 0 ||
        item.unitPrice === "" ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      );
    });

    if (hasInvalidItem) {
      setErrorMessage(
        "Enter a description, quantity, and unit price for every item."
      );
      return;
    }

    const estimateItems = enteredItems.map((item) => ({
      category: item.category,
      description: item.description.trim(),
      quantity: Number(item.quantity),
      unitPrice: Number(item.unitPrice),
    }));

    const estimateTotal = calculateEstimateTotal(enteredItems);
    const discountAmount = Number(discountByRepair[repairId] || 0);

    if (!Number.isFinite(discountAmount) || discountAmount < 0) {
      setErrorMessage("Enter a valid discount amount.");
      return;
    }

    if (discountAmount >= estimateTotal) {
      setErrorMessage("The discount must be less than the estimate total.");
      return;
    }

    setSavingRepairId(repairId);

    try {
      const response = await setRepairEstimateApi(
        repairId,
        estimateItems,
        discountAmount,
        diagnosisReport
      );

      if (response.data?.repair) {
        updateRepairInList(response.data.repair);
        setDiscountByRepair((currentDiscounts) => ({
          ...currentDiscounts,
          [repairId]: response.data.repair.discountAmount || 0,
        }));
        setDiagnosisByRepair((currentReports) => ({
          ...currentReports,
          [repairId]: response.data.repair.diagnosisReport || "",
        }));
      }

      setSuccessMessage(
        response.data?.message || "Inspection report and estimate sent."
      );
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not send the inspection report and estimate."
      );
    } finally {
      setSavingRepairId("");
    }
  }

  function calculateEstimateTotal(items) {
    return items.reduce((total, item) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;

      return total + quantity * unitPrice;
    }, 0);
  }

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            SERVICE CENTER
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Center dashboard
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Manage your center’s staff, services, and incoming repair work from
            this area.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Link
              className="block rounded-2xl border p-6 no-underline theme-border theme-surface"
              to="/centre-admin/manage-services"
            >
              <h2 className="text-xl font-bold theme-text">Manage services</h2>
              <p className="mt-3 leading-7 theme-muted">
                Review and update the repair services offered by this center.
              </p>
            </Link>

            <Link
              className="block rounded-2xl border p-6 no-underline theme-border theme-surface"
              to="/centre-admin/manage-staff"
            >
              <h2 className="text-xl font-bold theme-text">Manage staff</h2>
              <p className="mt-3 leading-7 theme-muted">
                View the staff connected to this center and manage their access.
              </p>
            </Link>
          </div>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Walk-in device intake</h2>
            <p className="mt-2 leading-7 theme-muted">
              Record a device a customer has brought to your center. Enter the
              email linked to the customer’s TechRevive account.
            </p>

            <form
              className="mt-5 grid gap-4 md:grid-cols-2"
              onSubmit={handleWalkInSubmit}
            >
              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-customer-email"
                >
                  Customer account email
                </label>
                <input
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-customer-email"
                  name="customerEmail"
                  type="email"
                  placeholder="customer@example.com"
                  required
                />
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-contact-phone"
                >
                  Contact phone
                </label>
                <input
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-contact-phone"
                  name="contactPhone"
                  type="tel"
                  placeholder="Customer phone number"
                  required
                />
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-device-type"
                >
                  Device type
                </label>
                <select
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-device-type"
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
                  <option value="other">Other device</option>
                </select>
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-device-model"
                >
                  Brand and model
                </label>
                <input
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-device-model"
                  name="deviceModel"
                  type="text"
                  placeholder="For example, brand and model"
                  required
                />
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-issue-type"
                >
                  Customer-reported issue
                </label>
                <select
                  className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-issue-type"
                  name="issueType"
                  defaultValue="other"
                  required
                >
                  <option value="screen">Screen or display</option>
                  <option value="battery">Battery or charging</option>
                  <option value="performance">Performance</option>
                  <option value="keyboard">Keyboard or buttons</option>
                  <option value="other">Not sure / other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label
                  className="mb-2 block text-sm font-semibold"
                  htmlFor="walkin-issue-description"
                >
                  What did the customer notice?
                </label>
                <textarea
                  className="min-h-28 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                  id="walkin-issue-description"
                  name="issueDescription"
                  placeholder="Record the customer's description. The technician's diagnosis will be added below."
                  required
                />
              </div>

              <button
                className="rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2 md:justify-self-start"
                type="submit"
                disabled={isCreatingWalkIn}
              >
                {isCreatingWalkIn
                  ? "Recording device..."
                  : "Record walk-in device"}
              </button>
            </form>
          </section>

          <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Repair requests</h2>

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

            {isLoading ? (
              <p className="mt-4 theme-muted">Loading repair requests...</p>
            ) : repairs.length === 0 ? (
              <p className="mt-4 leading-7 theme-muted">
                No repair requests are available for this center yet.
              </p>
            ) : (
              <div className="mt-6 space-y-5">
                {repairs.map((repair) => {
                  const items = getItemsForRepair(repair._id);
                  const estimateTotal = calculateEstimateTotal(items);
                  const discountAmount = Number(
                    discountByRepair[repair._id] || 0
                  );
                  const finalAmount = Math.max(
                    0,
                    estimateTotal - discountAmount
                  );

                  return (
                    <article
                      className="rounded-xl border p-5 theme-border"
                      key={repair._id}
                    >
                      <h3 className="text-lg font-bold">{repair.deviceModel}</h3>

                      <p className="mt-2 text-sm theme-muted">
                        {formatStatus(repair.deviceType)} ·{" "}
                        {repair.requestSource === "walkIn"
                          ? "Walk-in"
                          : "Online request"}{" "}
                        · Request ID: {repair._id}
                      </p>

                      <p className="mt-2 text-sm">
                        Issue: {formatStatus(repair.issueType)}
                      </p>

                      <p className="mt-2 leading-7 theme-muted">
                        {repair.issueDescription}
                      </p>

                      <p className="mt-3 text-sm font-semibold">
                        Status: {formatStatus(repair.status)}
                      </p>

                      {repair.assignedStaffId ? (
                        <p className="mt-2 text-sm theme-muted">
                          Staff member is assigned.
                        </p>
                      ) : (
                        <form
                          className="mt-5 flex flex-wrap items-end gap-3"
                          onSubmit={(event) =>
                            handleAssignStaff(event, repair._id)
                          }
                        >
                          <div className="min-w-56 flex-1">
                            <label
                              className="mb-2 block text-sm font-semibold"
                              htmlFor={`staff-${repair._id}`}
                            >
                              Assign to staff
                            </label>
                            <select
                              className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                              id={`staff-${repair._id}`}
                              value={selectedStaff[repair._id] || ""}
                              onChange={(event) =>
                                setSelectedStaff((current) => ({
                                  ...current,
                                  [repair._id]: event.target.value,
                                }))
                              }
                              required
                            >
                              <option value="" disabled>
                                Choose staff member
                              </option>
                              {staffMembers.map((staff) => (
                                <option key={staff._id} value={staff._id}>
                                  {staff.username} ({staff.email})
                                </option>
                              ))}
                            </select>
                          </div>

                          <button
                            className="rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                            type="submit"
                            disabled={
                              savingRepairId === repair._id ||
                              staffMembers.length === 0
                            }
                          >
                            {savingRepairId === repair._id
                              ? "Assigning..."
                              : "Assign repair"}
                          </button>
                        </form>
                      )}

                      {repair.assignedStaffId && (
                        <form
                          className="mt-5 border-t pt-5 theme-border"
                          onSubmit={(event) =>
                            handleSetEstimate(event, repair._id)
                          }
                        >
                          <h4 className="font-bold">
                            Inspection report and estimate
                          </h4>
                          <p className="mt-1 text-sm theme-muted">
                            Review the technician’s report or enter your own,
                            then add the parts, labor, and discount.
                          </p>

                          <label
                            className="mt-4 block text-sm font-semibold"
                            htmlFor={`diagnosis-${repair._id}`}
                          >
                            Diagnosis report
                          </label>
                          <textarea
                            className="mt-2 min-h-28 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                            id={`diagnosis-${repair._id}`}
                            value={diagnosisByRepair[repair._id] ?? ""}
                            onChange={(event) =>
                              setDiagnosisByRepair((currentReports) => ({
                                ...currentReports,
                                [repair._id]: event.target.value,
                              }))
                            }
                            placeholder="Describe the inspection findings and recommended repair."
                            required
                          />

                          <div className="mt-4 space-y-4">
                            {items.map((item, index) => (
                              <div
                                className="grid gap-3 rounded-lg border p-4 theme-border sm:grid-cols-2"
                                key={`${repair._id}-estimate-${index}`}
                              >
                                <div>
                                  <label
                                    className="mb-2 block text-sm font-semibold"
                                    htmlFor={`category-${repair._id}-${index}`}
                                  >
                                    Item type
                                  </label>
                                  <select
                                    className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                                    id={`category-${repair._id}-${index}`}
                                    value={item.category}
                                    onChange={(event) =>
                                      updateEstimateItem(
                                        repair._id,
                                        index,
                                        "category",
                                        event.target.value
                                      )
                                    }
                                  >
                                    <option value="part">Part</option>
                                    <option value="labor">Labor</option>
                                  </select>
                                </div>

                                <div>
                                  <label
                                    className="mb-2 block text-sm font-semibold"
                                    htmlFor={`description-${repair._id}-${index}`}
                                  >
                                    Description
                                  </label>
                                  <input
                                    className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                                    id={`description-${repair._id}-${index}`}
                                    type="text"
                                    placeholder={
                                      item.category === "part"
                                        ? "Example: Replacement screen"
                                        : "Example: Screen replacement labor"
                                    }
                                    value={item.description}
                                    onChange={(event) =>
                                      updateEstimateItem(
                                        repair._id,
                                        index,
                                        "description",
                                        event.target.value
                                      )
                                    }
                                    required
                                  />
                                </div>

                                <div>
                                  <label
                                    className="mb-2 block text-sm font-semibold"
                                    htmlFor={`quantity-${repair._id}-${index}`}
                                  >
                                    Quantity
                                  </label>
                                  <input
                                    className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                                    id={`quantity-${repair._id}-${index}`}
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={item.quantity}
                                    onChange={(event) =>
                                      updateEstimateItem(
                                        repair._id,
                                        index,
                                        "quantity",
                                        event.target.value
                                      )
                                    }
                                    required
                                  />
                                </div>

                                <div>
                                  <label
                                    className="mb-2 block text-sm font-semibold"
                                    htmlFor={`unit-price-${repair._id}-${index}`}
                                  >
                                    Price per item (₹)
                                  </label>
                                  <input
                                    className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                                    id={`unit-price-${repair._id}-${index}`}
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={item.unitPrice}
                                    onChange={(event) =>
                                      updateEstimateItem(
                                        repair._id,
                                        index,
                                        "unitPrice",
                                        event.target.value
                                      )
                                    }
                                    required
                                  />
                                </div>

                                <button
                                  className="text-left text-sm font-semibold text-red-600 disabled:opacity-50 sm:col-span-2"
                                  type="button"
                                  onClick={() =>
                                    removeEstimateItem(repair._id, index)
                                  }
                                  disabled={items.length === 1}
                                >
                                  Remove this item
                                </button>
                              </div>
                            ))}
                          </div>

                          <button
                            className="mt-4 rounded-lg border px-4 py-2 text-sm font-semibold theme-border theme-text"
                            type="button"
                            onClick={() => addEstimateItem(repair._id)}
                          >
                            Add another item
                          </button>

                          <div className="mt-5 max-w-sm space-y-2">
                            <p className="text-lg font-bold">
                              Estimate subtotal: ₹{estimateTotal.toFixed(2)}
                            </p>

                            <div>
                              <label
                                className="mb-2 block text-sm font-semibold"
                                htmlFor={`discount-${repair._id}`}
                              >
                                Discount amount (₹)
                              </label>
                              <input
                                className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                                id={`discount-${repair._id}`}
                                type="number"
                                min="0"
                                step="0.01"
                                value={discountByRepair[repair._id] ?? 0}
                                onChange={(event) =>
                                  setDiscountByRepair((currentDiscounts) => ({
                                    ...currentDiscounts,
                                    [repair._id]: event.target.value,
                                  }))
                                }
                              />
                            </div>

                            <p className="text-lg font-bold">
                              Final amount: ₹{finalAmount.toFixed(2)}
                            </p>
                          </div>

                          <button
                            className="mt-4 rounded-lg px-5 py-3 text-sm font-semibold theme-primary disabled:opacity-60"
                            type="submit"
                            disabled={savingRepairId === repair._id}
                          >
                            {savingRepairId === repair._id
                              ? "Sending..."
                              : "Send report and estimate"}
                          </button>
                        </form>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default CentreDashboard;