import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { requestPasswordResetApi } from "../services/allApi";

function ForgotPassword({ isDarkMode, onToggleTheme }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await requestPasswordResetApi(email);
      setMessage(
        response.data?.message ||
          "If an account exists for that email, a password-reset link will be sent."
      );
    } catch (error) {
      const errorData = error.response?.data;
      setErrorMessage(
        typeof errorData === "string"
          ? errorData
          : "Could not request a password reset. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />

      <main className="min-h-[70vh] px-5 py-12">
        <section className="mx-auto max-w-xl rounded-2xl border p-6 theme-border theme-surface md:p-8">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ACCOUNT HELP
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Forgot your password?
          </h1>

          <p className="mt-3 leading-7 theme-muted">
            Enter the email address connected to your account. If an account
            matches, we’ll send you a link to reset its password.
          </p>

          <form className="mt-6" onSubmit={handleSubmit}>
            <label
              className="mb-2 block text-sm font-semibold"
              htmlFor="email"
            >
              Email address
            </label>

            <input
              className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your account email"
              autoComplete="email"
              required
            />

            {message && (
              <p className="mt-4 text-sm theme-muted" role="status">
                {message}
              </p>
            )}

            {errorMessage && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              className="mt-6 w-full rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending request..." : "Send reset link"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm theme-muted">
            Remembered your password?{" "}
            <Link className="font-semibold underline" to="/login">
              Back to sign in
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ForgotPassword;