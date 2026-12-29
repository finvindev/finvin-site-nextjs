"use client";

import { useRef, useState } from "react";
import TurnstileWidget from "../common/TurnstileWidget";

const ALLOWED_FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];

function FileField({ label, name, required = false }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileName("");
      setFileError("");
      return;
    }

    const isAllowed = ALLOWED_FILE_EXTENSIONS.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!isAllowed) {
      inputRef.current.value = "";
      setFileName("");
      setFileError("Only PDF or Doc format expected.");
      return;
    }

    setFileError("");
    setFileName(file.name);
  };

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = "";
    setFileName("");
    setFileError("");
  };

  return (
    <div>
      <label className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
        {label}
      </label>
      <div
        className="flex items-center gap-3 rounded-xl bg-white border px-2 py-2"
        style={{ borderColor: "var(--line)" }}
      >
        <label className="shrink-0 rounded-full bg-[var(--brand)] text-white text-xs font-semibold px-4 py-2 cursor-pointer">
          Choose File
          <input
            ref={inputRef}
            type="file"
            name={name}
            required={required}
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            className="sr-only"
          />
        </label>
        <span className="flex-1 truncate text-sm text-[var(--ink)]/70">
          {fileName || "No file chosen"}
        </span>
        {fileName && (
          <button
            type="button"
            onClick={handleClear}
            aria-label={`Remove ${label.toLowerCase()}`}
            className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full text-[var(--ink)]/50 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
          >
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>
      {fileError && <p className="mt-1 text-xs text-red-600">{fileError}</p>}
    </div>
  );
}

const FIELD_CLASS =
  "w-full rounded-xl bg-white px-4 py-3 text-sm text-[var(--ink)] border outline-none focus:border-[var(--brand)] transition-colors placeholder:text-[var(--muted)]";

export default function CareerSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handlePhoneChange = (e) => {
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.target);
    const email = formData.get("email")?.trim() || "";

    if (phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    formData.set("phone", `+91${phone}`);
    setSubmitting(true);

    try {
      const res = await fetch("/api/apply", {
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
    <section id="career" className="w-full bg-[#f8f8f8] scroll-mt-28">
      <div className="max-w-[700px] mx-auto px-6 sm:px-10 py-8 sm:py-10 text-center">
        <p className="text-xs font-bold tracking-[0.15em] uppercase text-[var(--brand)] mb-4">
          Career
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink)] mb-2">
          Join the team that made a difference.
        </h2>
        <p className="text-sm text-[var(--ink)]/70 mb-10">
          Tell us a bit about yourself and we&apos;ll be in touch.
        </p>

        {submitted ? (
          <div className="rounded-2xl bg-white border p-10" style={{ borderColor: "var(--line)" }}>
            <p className="font-display font-bold text-lg text-[var(--brand)] mb-2">
              Application received.
            </p>
            <p className="text-sm text-[var(--ink)]/70">
              Thanks for reaching out — our team will review your application and get back to you.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 text-left"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
            />

            <div>
              <label className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                required
                placeholder="Your full name"
                className={FIELD_CLASS}
                style={{ borderColor: "var(--line)" }}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                  Phone Number
                </label>
                <div
                  className="flex items-center rounded-xl bg-white border overflow-hidden focus-within:border-[var(--brand)] transition-colors"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="px-3 py-3 text-sm text-[var(--ink)]/70 border-r shrink-0" style={{ borderColor: "var(--line)" }}>
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    pattern="\d{10}"
                    title="Phone number must be exactly 10 digits."
                    maxLength={10}
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="00000 00000"
                    className="w-full px-3 py-3 text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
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
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                Role Applying For
              </label>
              <input
                type="text"
                name="role"
                required
                placeholder="e.g. Chartered Accountant"
                className={FIELD_CLASS}
                style={{ borderColor: "var(--line)" }}
              />
            </div>

            <FileField label="Resume" name="resume" required />

            <FileField label="Cover Letter" name="coverLetter" />

            <div className="self-center">
              <TurnstileWidget />
            </div>

            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 rounded-full bg-[var(--brand)] text-white text-sm font-semibold px-8 py-3 hover:bg-[var(--brand-2)] transition-colors self-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
