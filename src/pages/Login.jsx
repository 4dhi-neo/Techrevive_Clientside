import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  googleSignInApi,
  userSignInApi,
} from "../services/allApi";

function Login({ isDarkMode, onToggleTheme }) {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  function finishSignIn(response) {
    const token = response.data?.token;
    const userType = response.data?.user?.userType || "customer";

    if (!token) {
      setErrorMessage("The server did not return a login token.");
      return;
    }

    sessionStorage.setItem("token", token);
    sessionStorage.setItem("userType", userType);

    if (userType === "staff") {
      navigate("/staff/dashboard");
    } else if (userType === "centreAdmin") {
      navigate("/centre-admin/dashboard");
    } else if (userType === "superAdmin") {
      navigate("/super-admin/dashboard");
    } else {
      navigate("/");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const response = await userSignInApi({ email, password });
      finishSignIn(response);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Sign in failed. Check your email and password."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSuccess(credentialResponse) {
    setErrorMessage("");

    if (!credentialResponse.credential) {
      setErrorMessage("Google sign-in did not return a credential.");
      return;
    }

    setIsGoogleSubmitting(true);

    try {
      const response = await googleSignInApi(credentialResponse.credential);
      finishSignIn(response);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Google sign-in failed. Please try again."
      );
    } finally {
      setIsGoogleSubmitting(false);
    }
  }

  return (
    <>
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <section>
            <p
              className="text-sm font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              WELCOME BACK
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Sign in to TechRevive
            </h1>

            <p className="mt-4 max-w-md leading-7 theme-muted">
              Sign in to request a repair, follow its progress, and view your
              repair details.
            </p>
          </section>

          <section className="rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Your account</h2>

            <p className="mt-2 text-sm theme-muted">
              Enter your email and password to continue.
            </p>

            <form className="mt-6" onSubmit={handleSubmit}>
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
                placeholder="Enter your email"
                autoComplete="email"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="password"
              >
                Password
              </label>

              <input
                className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <div className="mt-3 text-right">
                <Link
                  className="text-sm font-semibold underline"
                  to="/forgot-password"
                >
                  Forgot password?
                </Link>
              </div>

              {errorMessage && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                className="mt-6 w-full rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting || isGoogleSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 theme-border" />
              <span className="text-sm theme-muted">or</span>
              <span className="h-px flex-1 theme-border" />
            </div>

            <div className="flex justify-center">
              {isGoogleSubmitting ? (
                <p className="text-sm theme-muted">
                  Signing in with Google...
                </p>
              ) : (
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    setErrorMessage("Google sign-in was cancelled or failed.")
                  }
                  theme={isDarkMode ? "filled_black" : "outline"}
                  text="continue_with"
                  shape="rectangular"
                />
              )}
            </div>

            <p className="mt-6 text-center text-sm theme-muted">
              New to TechRevive?{" "}
              <Link className="font-semibold underline" to="/register">
                Create an account
              </Link>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;