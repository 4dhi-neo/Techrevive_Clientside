import Header from "../components/Header";
import Footer from "../components/Footer";

function About({ isDarkMode, onToggleTheme }) {
  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <section className="rounded-2xl border p-8 theme-border theme-surface md:p-12">
            <p
              className="text-sm font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              ABOUT TECHREVIVE
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              A clearer way to manage gadget repairs
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 theme-muted">
              TechRevive brings customers, repair staff, and service centers
              together in one place. Customers can follow their repair from
              request to completion, review an estimate, and access a bill after
              payment is confirmed.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold">How the repair process works</h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border p-6 theme-border theme-surface">
                <h3 className="text-lg font-bold">1. Submit a request</h3>
                <p className="mt-3 leading-7 theme-muted">
                  The customer describes the device and the issue that needs
                  attention.
                </p>
              </article>

              <article className="rounded-2xl border p-6 theme-border theme-surface">
                <h3 className="text-lg font-bold">2. Review the estimate</h3>
                <p className="mt-3 leading-7 theme-muted">
                  The service center assigns the repair and sends an estimate
                  for the customer to review.
                </p>
              </article>

              <article className="rounded-2xl border p-6 theme-border theme-surface">
                <h3 className="text-lg font-bold">3. Follow repair progress</h3>
                <p className="mt-3 leading-7 theme-muted">
                  Customers can view updates as staff work on the repair.
                </p>
              </article>

              <article className="rounded-2xl border p-6 theme-border theme-surface">
                <h3 className="text-lg font-bold">4. Pay and view the bill</h3>
                <p className="mt-3 leading-7 theme-muted">
                  After the repair is completed, the customer can pay online
                  and access the printable bill once payment is confirmed.
                </p>
              </article>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border p-8 theme-border theme-surface">
            <h2 className="text-2xl font-bold">Built for the repair team</h2>

            <p className="mt-3 max-w-3xl leading-7 theme-muted">
              TechRevive gives customers, service staff, service center
              administrators, and platform administrators pages suited to
              their responsibilities. Each role can work with the repair
              information relevant to them.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default About;