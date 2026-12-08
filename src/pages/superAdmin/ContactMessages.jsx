import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getContactMessagesApi,
  updateContactMessageStatusApi,
} from "../../services/allApi";

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function ContactMessages({ isDarkMode, onToggleTheme }) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingMessageId, setUpdatingMessageId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadMessages() {
    setErrorMessage("");

    try {
      const response = await getContactMessagesApi();
      setMessages(response.data);
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not load contact messages. Please sign in as a super admin."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleStatusUpdate(messageId, status) {
    setUpdatingMessageId(messageId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await updateContactMessageStatusApi(
        messageId,
        status
      );

      const updatedMessage = response.data?.contactMessage;

      if (updatedMessage) {
        setMessages((currentMessages) =>
          currentMessages.map((message) =>
            message._id === messageId ? updatedMessage : message
          )
        );
      }

      setSuccessMessage(
        response.data?.message || "Message status updated."
      );
    } catch (error) {
      const message = error.response?.data;

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Could not update the message status."
      );
    } finally {
      setUpdatingMessageId("");
    }
  }

  return (
    <>
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            className="text-sm font-semibold theme-muted hover:underline"
            to="/super-admin/dashboard"
          >
            ← Back to Super Admin Dashboard
          </Link>

          <h1 className="mt-6 text-4xl font-bold tracking-tight">
            Contact messages
          </h1>

          <p className="mt-3 max-w-2xl leading-7 theme-muted">
            Messages submitted through the Contact page appear here.
          </p>

          {errorMessage && (
            <p className="mt-6 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-4 text-sm text-green-600" role="status">
              {successMessage}
            </p>
          )}

          {isLoading ? (
            <p className="mt-8 theme-muted">Loading contact messages...</p>
          ) : messages.length === 0 ? (
            <section className="mt-8 rounded-2xl border p-8 text-center theme-border theme-surface">
              <h2 className="text-xl font-bold">No messages yet</h2>
              <p className="mt-2 theme-muted">
                New Contact page submissions will appear here.
              </p>
            </section>
          ) : (
            <section className="mt-8 space-y-5">
              {messages.map((message) => (
                <article
                  className="rounded-2xl border p-6 theme-border theme-surface"
                  key={message._id}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold">
                        {message.subject}
                      </h2>
                      <p className="mt-2 text-sm theme-muted">
                        From {message.name} · {message.email}
                      </p>
                      <p className="mt-2 text-sm theme-muted">
                        Received:{" "}
                        {message.createdAt
                          ? new Date(message.createdAt).toLocaleString()
                          : "Date unavailable"}
                      </p>
                    </div>

                    <span className="rounded-full border px-3 py-1 text-sm theme-border">
                      {formatStatus(message.status)}
                    </span>
                  </div>

                  <p className="mt-5 whitespace-pre-wrap leading-7 theme-muted">
                    {message.message}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      className="rounded-lg px-4 py-2 text-sm font-semibold no-underline theme-primary"
                      href={`mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent(
                        `Re: ${message.subject}`
                      )}`}
                    >
                      Reply by email
                    </a>

                    {message.status === "new" && (
                      <button
                        className="rounded-lg border px-4 py-2 text-sm font-semibold theme-border theme-text disabled:opacity-60"
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(message._id, "read")
                        }
                        disabled={updatingMessageId === message._id}
                      >
                        {updatingMessageId === message._id
                          ? "Updating..."
                          : "Mark as read"}
                      </button>
                    )}

                    {message.status !== "responded" && (
                      <button
                        className="rounded-lg border px-4 py-2 text-sm font-semibold theme-border theme-text disabled:opacity-60"
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(message._id, "responded")
                        }
                        disabled={updatingMessageId === message._id}
                      >
                        {updatingMessageId === message._id
                          ? "Updating..."
                          : "Mark as responded"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ContactMessages;