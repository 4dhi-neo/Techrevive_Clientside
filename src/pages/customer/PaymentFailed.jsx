import { Link, useSearchParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function PaymentFailed({ isDarkMode, onToggleTheme }) {
  const [searchParams] = useSearchParams();
  const repairId = searchParams.get("repairId");

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="grid min-h-[70vh] place-items-center px-5 py-12">
        <section className="w-full max-w-xl rounded-2xl border p-8 text-center theme-border theme-surface md:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full theme-soft text-2xl font-bold">
            !
          </div>

          <p
            className="mt-6 text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            STRIPE CHECKOUT
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Payment wasn’t completed
          </h1>

          <p className="mt-4 leading-7 theme-muted">
            Checkout was cancelled or the payment did not finish. You can return
            to your repair and try again.
          </p>

          <Link
            className="mt-6 inline-block rounded-lg px-5 py-3 font-semibold no-underline theme-primary"
            to={
              repairId
                ? `/customer/repair/${repairId}`
                : "/my-repairs"
            }
          >
            {repairId ? "Return to this repair" : "Back to My Repairs"}
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default PaymentFailed;