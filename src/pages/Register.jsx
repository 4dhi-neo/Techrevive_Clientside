import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { userSignUpApi } from "../services/allApi";

function Register({ isDarkMode, onToggleTheme }) {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    const form = event.currentTarget;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    const userData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      password,
    };

    setIsSubmitting(true);

    try {
      await userSignUpApi(userData);
      navigate("/login", { replace: true });
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not create your account. Please try again."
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

      <main className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <section>
            <p
              className="text-sm font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              CREATE YOUR ACCOUNT
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Get started with TechRevive
            </h1>

            <p className="mt-4 max-w-md leading-7 theme-muted">
              Create a customer account to request device repairs and keep track
              of your repair updates.
            </p>
          </section>

          <section className="rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Customer registration</h2>

            <p className="mt-2 text-sm theme-muted">
              Fill in your details to create an account.
            </p>

            <form className="mt-6" onSubmit={handleSubmit}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="name"
              >
                Full name
              </label>

              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="email"
              >
                Email address
              </label>

              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="phone"
              >
                Phone number
              </label>

              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="phone"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                autoComplete="tel"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="password"
              >
                Password
              </label>

              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                minLength="8"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="confirmPassword"
              >
                Confirm password
              </label>

              <input
                className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Enter your password again"
                autoComplete="new-password"
                minLength="8"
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
                {isSubmitting ? "Creating account..." : "Create account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm theme-muted">
              Already have an account?{" "}
              <Link className="font-semibold underline" to="/login">
                Sign in
              </Link>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Register;