"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const topics = [
  "Using the app",
  "A KYC question",
  "Partnership or business",
  "Complaint or grievance",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 outline-none transition focus:border-moon focus:ring-2 focus:ring-moon/20";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Could not send. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-full flex-col items-center justify-center rounded-3xl border border-line bg-white p-10 text-center"
        >
          <svg viewBox="0 0 52 52" className="h-16 w-16 text-action">
            <motion.circle
              cx="26"
              cy="26"
              r="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            <motion.path
              d="M15 27 l8 8 l14 -16"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
          </svg>
          <h2 className="mt-6 font-display text-2xl font-semibold">
            Message received
          </h2>
          <p className="mt-2 max-w-sm text-muted">
            Thank you. We will reply to the email address you gave us.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-5 rounded-3xl border border-line bg-white p-7 md:p-9"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                Name
              </label>
              <input id="name" name="name" required className={field} />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </label>
              <input id="email" name="email" type="email" required className={field} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                Mobile number <span className="text-muted">(optional)</span>
              </label>
              <input id="phone" name="phone" type="tel" className={field} />
            </div>
            <div>
              <label htmlFor="topic" className="mb-1.5 block text-sm font-medium">
                What is it about?
              </label>
              <select id="topic" name="topic" className={field} defaultValue={topics[0]}>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={1000}
              required
              className={field}
            />
          </div>

          {/* hidden spam trap */}
          <div className="hidden" aria-hidden="true">
            <input name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <p className="text-sm text-muted">
            Please do not send your PAN, Aadhaar, bank or card details here.
          </p>

          {status === "error" && (
            <p role="alert" className="rounded-xl border border-ink bg-panel px-4 py-3 text-sm font-medium">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-action px-8 py-3.5 font-medium text-white transition hover:bg-moon disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}