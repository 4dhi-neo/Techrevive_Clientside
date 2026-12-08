import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { createContactMessageApi } from "../services/allApi";

function Contact({ isDarkMode, onToggleTheme }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;

    const contactData = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      const response = await createContactMessageApi(contactData);

      setSuccessMessage(
        response.data?.message || "Your message has been sent."
      );

      form.reset();
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not send your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <section>
            <p
              className="text-sm font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              CONTACT TECHREVIVE
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight">
              How can we help?
            </h1>

            <p className="mt-4 leading-7 theme-muted">
              Send us a message about TechRevive or your repair experience.
              Include enough detail so our team can understand your question.
            </p>

            <div className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
              <h2 className="text-xl font-bold">Repair support</h2>
              <p className="mt-3 leading-7 theme-muted">
                For an update about a repair request, sign in to your customer
                account and open My repairs.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border p-6 theme-border theme-surface md:p-8">
            <h2 className="text-2xl font-bold">Send us a message</h2>

            <form className="mt-6" onSubmit={handleSubmit}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="contact-name"
              >
                Your name
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="contact-name"
                name="name"
                type="text"
                maxLength="100"
                autoComplete="name"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="contact-email"
              >
                Email address
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="contact-email"
                name="email"
                type="email"
                maxLength="254"
                autoComplete="email"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="contact-subject"
              >
                Subject
              </label>
              <input
                className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="contact-subject"
                name="subject"
                type="text"
                maxLength="150"
                required
              />

              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="contact-message"
              >
                Message
              </label>
              <textarea
                className="min-h-36 w-full resize-y rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                id="contact-message"
                name="message"
                maxLength="2000"
                required
              />

              {errorMessage && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {errorMessage}
                </p>
              )}

              {successMessage && (
                <p className="mt-4 text-sm text-green-600" role="status">
                  {successMessage}
                </p>
              )}

              <button
                className="mt-6 rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;