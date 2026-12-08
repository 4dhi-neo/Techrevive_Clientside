import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home({ isDarkMode, onToggleTheme }) {
  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main id="top">
        <section className="mx-auto grid w-[min(1120px,calc(100%-32px))] items-center gap-10 py-14 md:min-h-[500px] md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.18em] theme-muted">
              GADGET REPAIR, MADE SIMPLE
            </p>

            <h1
              className="m-0 max-w-xl text-5xl leading-tight font-bold tracking-tight md:text-6xl"
              style={{ color: "var(--accent)" }}
            >
              Get your device back to doing what it does best.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 theme-muted">
              Request a repair, understand the estimate, and follow each step
              until your device is ready.
            </p>
            <a
              className="mt-5 inline-block rounded-lg px-5 py-3 text-sm font-semibold no-underline theme-primary"
              href="#services"
            >
              Explore repair services <span aria-hidden="true">→</span>
            </a>
            <p className="mt-3 text-xs theme-muted">
              Phones, laptops, tablets, and more
            </p>
          </div>

          <div className="theme-soft flex min-h-80 items-center justify-center overflow-hidden rounded-3xl p-8">
            <div className="text-center">
              <div className="mx-auto grid h-48 w-32 place-items-center rounded-[2rem] border-8 theme-border theme-surface text-5xl shadow-xl">
                ⚙
              </div>
              <p className="mt-5 text-sm font-semibold theme-text">
                Care for the tech you depend on
              </p>
            </div>
          </div>
        </section>

        <section className="theme-surface border-y theme-border">
          <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-wrap items-center justify-between gap-4 py-5 text-sm">
            <p className="m-0 theme-text">
              <strong>One place</strong> to request service and stay informed.
            </p>
            <span className="theme-muted">Clear repair updates</span>
            <span className="theme-muted">Reviewed estimates</span>
            <span className="theme-muted">Printable bills</span>
          </div>
        </section>

        <section
          className="mx-auto w-[min(1040px,calc(100%-32px))] py-16 md:py-20"
          id="services"
        >
          <p
            className="mb-3 text-xs font-bold tracking-[0.18em]"
            style={{ color: "var(--accent)" }}
          >
            WHAT CAN WE HELP WITH?
          </p>
          <h2 className="m-0 max-w-xl text-3xl font-bold tracking-tight md:text-4xl">
            Repair support for your everyday tech
          </h2>
          <p className="mt-3 theme-muted">
            Choose the kind of device that needs attention.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <section className="rounded-2xl border p-6 theme-border theme-surface">
              <p
                className="text-xs font-bold"
                style={{ color: "var(--accent)" }}
              >
                01
              </p>
              <h3 className="mt-5 text-xl font-bold">Smartphones</h3>
              <p className="mt-2 text-sm leading-6 theme-muted">
                Screen, battery, charging, and other common issues.
              </p>
            </section>
            <section className="rounded-2xl border p-6 theme-border theme-surface">
              <p
                className="text-xs font-bold"
                style={{ color: "var(--accent)" }}
              >
                02
              </p>
              <h3 className="mt-5 text-xl font-bold">Laptops</h3>
              <p className="mt-2 text-sm leading-6 theme-muted">
                Help with performance, keyboard, display, and power issues.
              </p>
            </section>
            <section className="rounded-2xl border p-6 theme-border theme-surface">
              <p
                className="text-xs font-bold"
                style={{ color: "var(--accent)" }}
              >
                03
              </p>
              <h3 className="mt-5 text-xl font-bold">Tablets and more</h3>
              <p className="mt-2 text-sm leading-6 theme-muted">
                Support for tablets and other personal electronic devices.
              </p>
            </section>
          </div>
        </section>

        <section className="theme-soft py-16 md:py-20" id="how-it-works">
          <div className="mx-auto w-[min(1040px,calc(100%-32px))]">
            <p
              className="mb-3 text-xs font-bold tracking-[0.18em]"
              style={{ color: "var(--accent)" }}
            >
              A CLEARER REPAIR JOURNEY
            </p>
            <h2 className="m-0 text-3xl font-bold tracking-tight md:text-4xl">
              Know what happens next
            </h2>

            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  1
                </span>
                <h3 className="mt-4 font-bold">Send a request</h3>
                <p className="text-sm leading-6 theme-muted">
                  Describe your device and the issue.
                </p>
              </div>
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  2
                </span>
                <h3 className="mt-4 font-bold">Review the estimate</h3>
                <p className="text-sm leading-6 theme-muted">
                  See the proposed work and cost before repair begins.
                </p>
              </div>
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  3
                </span>
                <h3 className="mt-4 font-bold">Follow progress</h3>
                <p className="text-sm leading-6 theme-muted">
                  Check updates through to completion.
                </p>
              </div>
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-full theme-surface font-bold">
                  4
                </span>
                <h3 className="mt-4 font-bold">Pay and get your bill</h3>
                <p className="text-sm leading-6 theme-muted">
                  Pay online through Stripe and print or save the final bill.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="mx-auto my-14 flex w-[min(1120px,calc(100%-32px))] flex-col items-start justify-between gap-6 rounded-3xl p-8 theme-primary md:my-16 md:flex-row md:items-center md:p-12"
          id="about"
        >
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em]">
              READY WHEN YOU ARE
            </p>
            <h2 className="m-0 max-w-xl text-3xl font-bold tracking-tight">
              Let’s get your device back on track.
            </h2>
          </div>
          <a
            className="rounded-lg bg-white px-5 py-3 text-sm font-semibold no-underline"
            style={{ color: "var(--accent)" }}
            href="#services"
          >
            Find a repair service 
            <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
