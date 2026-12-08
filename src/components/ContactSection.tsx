"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-headline-line",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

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
      ref={sectionRef}
      className="relative border-t border-[rgba(244,242,236,0.1)] py-24 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-widest text-[#c8ff00]">
          07 // CONTACT
        </p>

        {/* Large Closing Typography */}
        <h2 className="mt-5 font-[family-name:var(--font-syne)] text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">
          <span className="split-line-mask">
            <span className="contact-headline-line block">
              Let&apos;s build something
            </span>
          </span>
          <span className="split-line-mask">
            <span className="contact-headline-line block text-[#c8ff00]">
              purposeful together.
            </span>
          </span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Email CTA & Socials */}
          <div className="contact-reveal lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-base leading-relaxed text-[#a3a098]">
                Available for custom SaaS builds, clinic &amp; agency web
                platforms, and full-stack .NET or Next.js architecture. Book a
                15-minute discovery call or send your project brief below.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${portfolioConfig.person.email}`}
                  className="gap-2 rounded-full bg-[#c8ff00] px-6 py-3.5 text-sm font-semibold text-[#0a0a0b] hover:bg-[#d8ff4d]"
                >
                  <span>{portfolioConfig.person.email}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.18)] bg-[#111113] px-5 py-3.5 text-xs font-medium text-[#f4f2ec] transition-colors hover:border-[#c8ff00]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#c8ff00]" />
                      <span className="text-[#c8ff00]">Copied</span>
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

            <div className="border-t border-[rgba(244,242,236,0.1)] pt-6">
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#6e6b64]">
                Social Profiles
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {portfolioConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#111113] px-4 py-2 text-xs font-medium text-[#f4f2ec] transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form (Web3Forms Direct Delivery) */}
          <div className="contact-reveal lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(244,242,236,0.12)] bg-[#111113] p-6 sm:p-8">
              {status === "success" ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#c8ff00]/15 text-[#c8ff00]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#f4f2ec]">
                    Message sent!
                  </h3>
                  <p className="text-sm leading-relaxed text-[#a3a098]">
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
                    className="mt-2 rounded-full border border-[rgba(244,242,236,0.16)] px-5 py-2.5 text-xs font-medium text-[#f4f2ec] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Hidden honeypot spam filter */}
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
                        className="block font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#a3a098]"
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
                        className="mt-2 w-full rounded-xl border border-[rgba(244,242,236,0.14)] bg-[#0a0a0b] px-4 py-3 text-sm text-[#f4f2ec] placeholder:text-[#6e6b64] focus:border-[#c8ff00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#a3a098]"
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
                        className="mt-2 w-full rounded-xl border border-[rgba(244,242,236,0.14)] bg-[#0a0a0b] px-4 py-3 text-sm text-[#f4f2ec] placeholder:text-[#6e6b64] focus:border-[#c8ff00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-wider text-[#a3a098]"
                    >
                      Project or Inquiry Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about what you are building, timeline, or role..."
                      className="mt-2 w-full resize-none rounded-xl border border-[rgba(244,242,236,0.14)] bg-[#0a0a0b] px-4 py-3 text-sm text-[#f4f2ec] placeholder:text-[#6e6b64] focus:border-[#c8ff00] focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
                      <span>{errorMessage}</span>
                      <a
                        href={mailtoHref}
                        className="underline hover:text-[#c8ff00]"
                      >
                        Email directly
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#6e6b64]">
                      Delivered directly to {portfolioConfig.person.email}
                    </span>

                    <MagneticButton
                      type="submit"
                      disabled={status === "submitting"}
                      className="gap-2 rounded-full bg-[#f4f2ec] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0a0a0b] transition-colors hover:bg-[#c8ff00] disabled:opacity-60"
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
                    </MagneticButton>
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
