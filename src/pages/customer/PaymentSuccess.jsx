import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { confirmCheckoutSessionApi } from "../../services/allApi";

function PaymentSuccess({ isDarkMode, onToggleTheme }) {
  const [searchParams] = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState("verifying");
  const [message, setMessage] = useState("");

  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    async function confirmPayment() {
      if (!sessionId) {
        setPaymentStatus("error");
        setMessage("The Stripe checkout session was not found in the return link.");
        return;
      }

      try {
        const response = await confirmCheckoutSessionApi(sessionId);
        const result = response.data;

        if (result?.paymentStatus === "paid") {
          setPaymentStatus("paid");
          setMessage("Your payment has been confirmed.");
        } else {
          setPaymentStatus("pending");
          setMessage(
            result?.message ||
              "Your payment is still being confirmed. Please check My Repairs again shortly."
          );
        }
      } catch (error) {
        setPaymentStatus("error");
        setMessage(
          error.response?.data?.message ||
            "We could not confirm the payment right now. Please check My Repairs again shortly."
        );
      }
    }

    confirmPayment();
  }, [sessionId]);

  const heading =
    paymentStatus === "paid"
      ? "Payment confirmed"
      : paymentStatus === "verifying"
        ? "Checking your payment"
        : paymentStatus === "pending"
          ? "Payment is processing"
          : "Payment confirmation unavailable";

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="grid min-h-[70vh] place-items-center px-5 py-12">
        <section className="w-full max-w-xl rounded-2xl border p-8 text-center theme-border theme-surface md:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full theme-soft text-2xl font-bold">
            {paymentStatus === "paid"
              ? "✓"
              : paymentStatus === "verifying"
                ? "…"
                : "!"}
          </div>

          <p
            className="mt-6 text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            STRIPE CHECKOUT
          </p>

          <h1 className="mt-3 text-3xl font-bold">{heading}</h1>

          <p className="mt-4 leading-7 theme-muted" aria-live="polite">
            {paymentStatus === "verifying"
              ? "Please wait while TechRevive checks the payment with Stripe."
              : message}
          </p>

          <Link
            className="mt-6 inline-block rounded-lg px-5 py-3 font-semibold no-underline theme-primary"
            to="/my-repairs"
          >
            Go to My Repairs
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default PaymentSuccess;