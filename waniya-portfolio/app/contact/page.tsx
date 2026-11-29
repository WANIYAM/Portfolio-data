"use client";

import { useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, SplitChars } from "@/components/Reveal";
import Polaroid from "@/components/Polaroid";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function ContactPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleNext() {
    if (!message.trim()) {
      setError("Please write a short note first.");
      return;
    }
    setError("");
    setStep(2);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    if (!name.trim() || !email.trim()) {
      setError("Please enter both your name and email.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      let response: Response;
      try {
        response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, website }),
        });
      } catch {
        setError("Network error. Please check your connection and try again.");
        return;
      }

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        setError("Unable to read the server response. Please try again.");
        return;
      }

      if (!response.ok) {
        const responseError =
          isRecord(result) && typeof result.error === "string" ? result.error : "";
        setError(responseError || "Something went wrong. Please try again.");
        return;
      }

      if (!isRecord(result) || result.ok !== true) {
        setError("Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ca-grid relative flex flex-1 flex-col px-4 py-10 sm:py-4">
      {/* Desktop Floating Polaroids */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Reveal
          spring
          className="absolute left-[9%] top-[14%] w-60 xl:w-72"
          initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(-14.4deg)" }}
        >
          <span className="pointer-events-auto block w-full">
            <Polaroid src="/placeholder-image.svg" />
          </span>
        </Reveal>

        <Reveal
          spring
          delay={0.1}
          className="absolute right-[9%] top-[18%] w-60 xl:w-72"
          initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(16.2deg)" }}
        >
          <span className="pointer-events-auto block w-full">
            <Polaroid src="/placeholder-image.svg" />
          </span>
        </Reveal>
      </div>

      {/* Centered Content */}
      <div className="relative mx-auto my-auto flex w-full max-w-2xl flex-col items-center">
        <div className="flex flex-col items-center">
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">
            {PORTFOLIO_DATA.contact.label}
          </p>
          <svg
            viewBox="0 0 64 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="mt-0.5 h-3 w-20"
            aria-hidden="true"
          >
            <path d="M3 4c18-3 40-3 58 0" />
            <path d="M9 9c14-2.5 32-2.5 46 0" />
          </svg>
        </div>

        {/* Tilted CONNECT Banner with Blue Corner Handles */}
        <div className="mt-3 -rotate-2">
          <div className="relative border-[3px] border-[var(--ca-ink)] px-5 py-1.5 sm:px-10">
            <span className="absolute -left-2 -top-2 h-4 w-4 bg-[var(--ca-blue)]" />
            <span className="absolute -right-2 -top-2 h-4 w-4 bg-[var(--ca-blue)]" />
            <span className="absolute -bottom-2 -left-2 h-4 w-4 bg-[var(--ca-blue)]" />
            <span className="absolute -bottom-2 -right-2 h-4 w-4 bg-[var(--ca-blue)]" />
            <span className="ca-display inline-block text-5xl uppercase leading-none tracking-tight text-[var(--ca-ink)] sm:text-8xl lg:text-9xl">
              <SplitChars text={PORTFOLIO_DATA.contact.banner} translateY="0.5em" />
            </span>
          </div>
        </div>

        {/* Yellow Sticky-Note 2-Step Form */}
        <Reveal className="mt-5 w-full max-w-md" initialStyle={{ opacity: 0, transform: "translateY(28px)" }}>
          <div className="bg-[var(--ca-yellow-soft)] p-5 shadow-[3px_5px_16px_rgba(17,18,18,0.16)]">
            {!submitted ? (
              <form noValidate onSubmit={handleSubmit}>
                <p className="ca-mono text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] sm:text-sm">
                  {PORTFOLIO_DATA.contact.description}
                </p>

                <div className="grid">
                  {/* Step 1: Message */}
                  <div className={`col-start-1 row-start-1 ${step === 2 ? "invisible" : ""}`}>
                    <textarea
                      id="ca-contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a story, or a project idea…"
                      aria-label="Your message"
                      className="mt-3 block min-h-28 w-full resize-none border-0 bg-transparent p-0 text-base text-[var(--ca-ink)] shadow-none outline-none placeholder:text-[var(--ca-ink)]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ca-blue)]"
                    />
                    <button
                      type="button"
                      onClick={handleNext}
                      className="ca-mono mt-3 inline-flex cursor-pointer bg-[var(--ca-ink)] px-4 py-2 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-[var(--ca-blue)] hover:text-[var(--ca-ink)]"
                    >
                      Next (1/2)
                    </button>
                  </div>

                  {/* Step 2: Name + Email */}
                  <div className={`col-start-1 row-start-1 ${step === 1 ? "invisible" : ""}`}>
                    <div className="mt-3 flex flex-col gap-3">
                      <div>
                        <label
                          htmlFor="ca-contact-name"
                          className="ca-mono block text-xs font-bold uppercase leading-none tracking-widest text-[var(--ca-ink)]/70"
                        >
                          Name
                        </label>
                        <input
                          id="ca-contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="mt-1 block min-h-11 w-full rounded-none border-0 border-b-2 border-[var(--ca-ink)]/25 bg-transparent p-0 pb-1 text-base text-[var(--ca-ink)] shadow-none outline-none placeholder:text-[var(--ca-ink)]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ca-blue)]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ca-contact-email"
                          className="ca-mono block text-xs font-bold uppercase leading-none tracking-widest text-[var(--ca-ink)]/70"
                        >
                          Email
                        </label>
                        <input
                          id="ca-contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="mt-1 block min-h-11 w-full rounded-none border-0 border-b-2 border-[var(--ca-ink)]/25 bg-transparent p-0 pb-1 text-base text-[var(--ca-ink)] shadow-none outline-none placeholder:text-[var(--ca-ink)]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ca-blue)]"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          setError("");
                          setStep(1);
                        }}
                        aria-label="Back to your note"
                        className="ca-mono cursor-pointer px-2 py-2 text-sm font-bold text-[var(--ca-ink)]/70 transition-colors hover:text-[var(--ca-ink)] disabled:opacity-50"
                      >
                        ←
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="ca-mono inline-flex cursor-pointer bg-[var(--ca-ink)] px-4 py-2 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-[var(--ca-blue)] hover:text-[var(--ca-ink)] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loading ? "Sending..." : "Send (2/2)"}
                      </button>
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="ca-mono mt-3 text-xs font-bold text-[var(--ca-magenta)]">{error}</p>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                  name="website"
                />
              </form>
            ) : (
              <div className="py-4 text-center">
                <h2 className="ca-display text-4xl uppercase text-[var(--ca-ink)]">
                  {PORTFOLIO_DATA.contact.successTitle}
                </h2>
                <p className="mt-2 text-base text-[var(--ca-ink)]/85">
                  {PORTFOLIO_DATA.contact.successBody}
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Status with Arrow */}
        <div className="mt-5 flex items-center gap-3">
          <svg
            viewBox="0 0 48 24"
            fill="none"
            stroke="var(--ca-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="h-6 w-12"
            aria-hidden="true"
          >
            <path d="M2 6c12 10 26 14 40 12" />
            <path d="M36 14l6 4-7 3" />
          </svg>
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">
            {PORTFOLIO_DATA.hero.status}
          </p>
        </div>

        {/* Direct Email */}
        <p className="mt-2 text-sm font-bold">
          <a
            href={`mailto:${PORTFOLIO_DATA.contact.email}`}
            className="ca-mono text-[var(--ca-blue)] underline-offset-2 hover:underline"
          >
            {PORTFOLIO_DATA.contact.email}
          </a>
        </p>

        {/* White Floating Social Card */}
        <div className="mt-4 flex gap-2 rounded-2xl bg-white px-6 py-2.5 shadow-[0_12px_32px_rgba(17,18,18,0.12)] sm:gap-6 sm:px-8">
          <a
            href={PORTFOLIO_DATA.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="ca-mono flex flex-col items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:text-[var(--ca-blue)]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>

          <a
            href={PORTFOLIO_DATA.links.email}
            aria-label="Email"
            className="ca-mono flex flex-col items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:text-[var(--ca-blue)]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}