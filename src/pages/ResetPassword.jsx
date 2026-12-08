import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { resetPasswordApi } from "../services/allApi";

function ResetPassword({ isDarkMode, onToggleTheme }) {
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordWasReset, setPasswordWasReset] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("The passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await resetPasswordApi(token, password);
      setMessage(
        response.data?.message || "Password reset successfully."
      );
      setPasswordWasReset(true);
    } catch (error) {
      const errorData = error.response?.data;
      setErrorMessage(
        typeof errorData === "string"
          ? errorData
          : "Could not reset the password. The link may have expired."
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
            ACCOUNT SECURITY
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Set a new password
          </h1>

          <p className="mt-3 leading-7 theme-muted">
            Choose a password with at least 8 characters.
          </p>

          {!passwordWasReset ? (
            <form className="mt-6" onSubmit={handleSubmit}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="password"
              >
                New password
              </label>

              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="confirmPassword"
              >
                Confirm new password
              </label>

              <input
                className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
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
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating password..." : "Reset password"}
              </button>
            </form>
          ) : (
            <>
              <p className="mt-6 text-sm text-green-700" role="status">
                {message}
              </p>

              <Link
                className="mt-6 inline-block rounded-lg px-5 py-3 font-semibold no-underline theme-primary"
                to="/login"
              >
                Go to sign in
              </Link>
            </>
          )}

          {!passwordWasReset && errorMessage && (
            <p className="mt-6 text-sm theme-muted">
              <Link className="font-semibold underline" to="/forgot-password">
                Request another reset link
              </Link>
            </p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ResetPassword;