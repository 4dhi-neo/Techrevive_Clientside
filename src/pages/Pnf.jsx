import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Pnf({ isDarkMode, onToggleTheme }) {
  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="grid min-h-[70vh] place-items-center px-5 py-12">
        <section className="max-w-xl text-center">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ERROR 404
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Page not found
          </h1>

          <p className="mt-4 leading-7 theme-muted">
            The page you’re looking for may have moved or the address may be
            incorrect.
          </p>

          <Link
            className="mt-6 inline-block rounded-lg px-5 py-3 font-semibold no-underline theme-primary"
            to="/"
          >
            Back to Home
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Pnf;