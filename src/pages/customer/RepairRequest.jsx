import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  createRepairRequestApi,
  getActiveCentresApi,
} from "../../services/allApi";

function RepairRequest({ isDarkMode, onToggleTheme }) {
  const navigate = useNavigate();

  const [centres, setCentres] = useState([]);
  const [isLoadingCentres, setIsLoadingCentres] = useState(true);
  const [centresError, setCentresError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadCentres() {
      try {
        const response = await getActiveCentresApi();
        setCentres(Array.isArray(response.data) ? response.data : []);
      } catch {
        setCentresError("Could not load service centers. Please refresh the page.");
      } finally {
        setIsLoadingCentres(false);
      }
    }

    loadCentres();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;

    const repairData = {
      centreId: form.centreId.value,
      deviceType: form.deviceType.value,
      deviceModel: form.deviceModel.value,
      issueType: form.issueType.value,
      issueDescription: form.issueDescription.value,
      contactPhone: form.contactPhone.value,
    };

    try {
      const response = await createRepairRequestApi(repairData);
      const newRepair = response.data?.repair;

      if (newRepair?._id) {
        navigate(`/customer/repair/${newRepair._id}`);
      } else {
        setErrorMessage("The server did not return the new repair details.");
      }
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not submit the repair request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const cannotSubmit =
    isSubmitting || isLoadingCentres || centres.length === 0;

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            REPAIR REQUEST
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Tell us about your device
          </h1>

          <p className="mt-4 leading-7 theme-muted">
            Choose the center you plan to visit, then describe what you’ve
            noticed. You don’t need to diagnose the technical problem—the
            technician can inspect your device.
          </p>

          <form
            className="mt-8 rounded-2xl border p-6 theme-border theme-surface md:p-8"
            onSubmit={handleSubmit}
          >
            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="centreId"
            >
              Service center
            </label>

            <select
              className="mb-2 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="centreId"
              name="centreId"
              defaultValue=""
              required
              disabled={isLoadingCentres || centres.length === 0}
            >
              <option value="" disabled>
                {isLoadingCentres
                  ? "Loading service centers..."
                  : "Choose a service center"}
              </option>

              {centres.map((centre) => (
                <option key={centre._id} value={centre._id}>
                  {centre.centreName} — {centre.address}
                </option>
              ))}
            </select>

            {centresError && (
              <p className="mb-5 text-sm text-red-600" role="alert">
                {centresError}
              </p>
            )}

            {!isLoadingCentres && !centresError && centres.length === 0 && (
              <p className="mb-5 text-sm text-red-600" role="alert">
                No active service centers are available right now.
              </p>
            )}

            <label
              className="mb-2 mt-5 block text-sm font-semibold"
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
              <option value="other">Other device</option>
            </select>

            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="deviceModel"
            >
              Brand and model
            </label>

            <input
              className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="deviceModel"
              name="deviceModel"
              type="text"
              placeholder="For example, brand and model"
              required
            />

            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="issueType"
            >
              What seems to be wrong?
            </label>

            <select
              className="mb-2 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="issueType"
              name="issueType"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Choose the closest description
              </option>
              <option value="screen">Screen or display problem</option>
              <option value="battery">Battery or charging problem</option>
              <option value="performance">Slow, freezing, or performance issue</option>
              <option value="keyboard">Keyboard or button problem</option>
              <option value="other">Not sure / something else</option>
            </select>

            <p className="mb-5 text-sm theme-muted">
              This is only your description. The technician will inspect the
              device and confirm the diagnosis.
            </p>

            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="issueDescription"
            >
              Describe what you noticed
            </label>

            <textarea
              className="mb-5 min-h-36 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="issueDescription"
              name="issueDescription"
              placeholder="For example: The phone gets hot and turns off after a few minutes."
              required
            />

            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="contactPhone"
            >
              Contact phone
            </label>

            <input
              className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="contactPhone"
              name="contactPhone"
              type="tel"
              autoComplete="tel"
              placeholder="Your phone number"
              required
            />

            {errorMessage && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              className="mt-6 w-full rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={cannotSubmit}
            >
              {isSubmitting ? "Sending request..." : "Send repair request"}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default RepairRequest;