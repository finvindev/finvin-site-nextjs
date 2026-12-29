"use client";

import { useEffect, useState } from "react";
import { useConsultationModal } from "./ConsultationModalContext";
import TurnstileWidget from "./TurnstileWidget";

const FIELD_CLASS =
  "w-full rounded-xl bg-white px-3.5 py-2.5 text-[13px] text-[var(--ink)] border outline-none focus:border-[var(--brand)] transition-colors placeholder:text-[var(--muted)]";

export default function ConsultationModal() {
  const { isOpen, closeModal } = useConsultationModal();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const MESSAGE_LIMIT = 100;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setSubmitting(false);
      setError("");
      setMessage("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const formData = new FormData(e.target);
      formData.set("phone", `+91 ${formData.get("phone")}`.trim());
      const res = await fetch("/api/consultation", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Submission failed.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div
        onClick={closeModal}
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--navy)]/40 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close"
          className="group absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-colors hover:bg-red-500 hover:border-red-500"
          style={{ borderColor: "var(--line)" }}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="#141b2e"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="transition-colors group-hover:stroke-white"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <p className="font-display font-bold text-lg text-[var(--brand)] mb-2">
              Request received.
            </p>
            <p className="text-sm text-[var(--ink)]/70">
              Thanks for reaching out — our team will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 inline-block rounded-full bg-[var(--brand)] text-white text-sm font-semibold px-6 py-3 hover:bg-[var(--brand-2)] transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display font-bold text-lg sm:text-xl text-[var(--ink)] mb-1 pr-8">
              Schedule a Consultation
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink)]/70 mb-4">
              Tell us a bit about what you need and we&apos;ll be in touch.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-left">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
              />

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  maxLength={50}
                  placeholder="Your full name"
                  className={FIELD_CLASS}
                  style={{ borderColor: "var(--line)" }}
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
                  Mobile Number
                </label>
                <div
                  className="flex items-stretch rounded-xl bg-white border overflow-hidden focus-within:border-[var(--brand)] transition-colors"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span
                    className="flex items-center px-3.5 text-[13px] text-[var(--ink)] border-r bg-[var(--paper-2)]"
                    style={{ borderColor: "var(--line)" }}
                  >
                    +91
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    placeholder="00000 00000"
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                    }}
                    className="w-full px-3.5 py-2.5 text-[13px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className={FIELD_CLASS}
                  style={{ borderColor: "var(--line)" }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[13px] font-semibold text-[var(--ink)]">
                    What help do you need?
                  </label>
                  <span className="text-xs text-[var(--muted)]">
                    {message.length}/{MESSAGE_LIMIT}
                  </span>
                </div>
                <textarea
                  name="message"
                  required
                  rows={3}
                  maxLength={MESSAGE_LIMIT}
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, MESSAGE_LIMIT))}
                  placeholder="Briefly describe the purpose of your consultation"
                  className={`${FIELD_CLASS} resize-none`}
                  style={{ borderColor: "var(--line)" }}
                />
              </div>

              <div className="self-center scale-90 origin-center">
                <TurnstileWidget />
              </div>

              {error && <p className="text-xs text-red-600 text-center">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 rounded-full bg-[var(--brand)] text-white text-sm font-semibold px-8 py-2.5 hover:bg-[var(--brand-2)] transition-colors self-center cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
