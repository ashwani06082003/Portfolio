"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { ActionButton } from "@/components/ActionButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioConfig.person.email}`;
    }
  };

  const mailtoHref = `mailto:${portfolioConfig.person.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    if (formData.botcheck) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: portfolioConfig.person.web3formsKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Inquiry from ${formData.name}`,
          from_name: `${portfolioConfig.person.fullName} Portfolio`,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Could not send message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending. You can email directly below."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
          Contact
        </p>

        <h2
          id="contact-heading"
          className="mt-2 max-w-3xl font-[family-name:var(--font-manrope)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Let&apos;s discuss a role, system, or{" "}
          <span className="text-[var(--accent)]">project build.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Email & Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                Open to Full-Stack &amp; .NET engineering roles, SaaS
                architecture work, and custom business application builds. Reach
                out directly or send a short brief using the form.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ActionButton
                  href={`mailto:${portfolioConfig.person.email}`}
                  className="inline-flex gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
                >
                  <span>{portfolioConfig.person.email}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span className="text-[var(--accent)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6">
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Profiles
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {portfolioConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form (Web3Forms payload & botcheck untouched) */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-[0_12px_34px_-24px_rgba(17,17,17,0.14)]">
              {status === "success" ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[var(--text-primary)]">
                    Message sent
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Thanks, {formData.name}. Your inquiry has been delivered
                    directly to {portfolioConfig.person.email}. I&apos;ll get
                    back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        name: "",
                        email: "",
                        message: "",
                        botcheck: "",
                      });
                    }}
                    className="mt-2 rounded-md border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={Boolean(formData.botcheck)}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        botcheck: e.target.checked ? "1" : "",
                      })
                    }
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--text-muted)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Jane Doe"
                        className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-elevated)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--text-muted)]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="jane@company.com"
                        className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-elevated)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--text-muted)]"
                    >
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about the role, architecture, or project timeline..."
                      className="mt-1.5 w-full resize-none rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-elevated)] focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-200">
                      <span>{errorMessage}</span>
                      <a
                        href={mailtoHref}
                        className="underline hover:text-[var(--accent)]"
                      >
                        Email directly
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[var(--text-muted)]">
                      Delivered directly to {portfolioConfig.person.email}
                    </span>

                    <ActionButton
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex gap-2 rounded-md bg-[var(--text-primary)] px-6 py-2.5 text-xs font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent)] disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <span>Sending...</span>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </ActionButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
