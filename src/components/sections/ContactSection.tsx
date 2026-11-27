"use client";

import { useEffect, useState } from "react";
import { Send, MessageCircle, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/agencyData";

interface ContactSectionProps {
  selectedPlan: string;
}

const PLAN_OPTIONS = [
  "Single Page Launch (₹4,999 • Live in 3 Days)",
  "Growth Multi-Page (₹9,999 • Live in 5 Days)",
  "Custom & 3D Flagship (Custom Quote)",
];

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState(PLAN_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (selectedPlan) {
      setPlan(selectedPlan);
    }
  }, [selectedPlan]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, plan, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your inquiry has been sent to our team."
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp."
      );
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#212121] py-24 sm:py-32 text-[#F7F7F7]"
    >
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#F7F7F7]/60">
            Contact
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white leading-[1.02]">
            Let&apos;s start!
          </h2>
          <p className="text-sm sm:text-base text-[#F7F7F7]/75 leading-relaxed">
            Tell us about your project via the form or message us directly on
            WhatsApp for a fast reply.
          </p>

          <div className="space-y-3 pt-4">
            <a
              href={getWhatsAppUrl(
                `Hi VectraIt! I'm interested in: ${plan}. Let's discuss!`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-[#F7F7F7] p-4 text-[#212121] transition hover:bg-[#4D65FF] hover:text-white"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                <div>
                  <p className="font-semibold text-sm">Message on WhatsApp</p>
                  <p className="text-xs opacity-75">Fastest way to start</p>
                </div>
              </div>
              <span className="text-xs font-mono">Chat →</span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:border-white/35"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-white/80" />
                <div>
                  <p className="font-medium text-white text-sm">Direct Email</p>
                  <p className="text-xs text-white/65">{SITE_CONFIG.email}</p>
                </div>
              </div>
              <span className="text-xs font-mono text-white/80">Send →</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl bg-white p-7 sm:p-9 space-y-5 text-[#212121]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Patel"
                className="w-full rounded-xl border border-[#212121]/12 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] placeholder:text-[#999999] focus:border-[#4D65FF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[#212121]/12 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] placeholder:text-[#999999] focus:border-[#4D65FF] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
                WhatsApp / Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-[#212121]/12 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] placeholder:text-[#999999] focus:border-[#4D65FF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-plan" className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
                Package
              </label>
              <select
                id="contact-plan"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="w-full rounded-xl border border-[#212121]/12 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] focus:border-[#4D65FF] focus:bg-white focus:outline-none"
              >
                {PLAN_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
                {!PLAN_OPTIONS.includes(plan) && (
                  <option value={plan}>{plan}</option>
                )}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
              Project Details *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your business type, pages needed, or any reference sites..."
              className="w-full rounded-xl border border-[#212121]/12 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] placeholder:text-[#999999] focus:border-[#4D65FF] focus:bg-white focus:outline-none resize-none"
            />
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#4D65FF]/30 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121] font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4D65FF]" />
              <span>{feedback}</span>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#212121]/20 bg-[#F7F7F7] px-4 py-3 text-sm text-[#212121]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#4D65FF]" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#212121] px-6 py-4 text-sm font-medium text-[#F7F7F7] transition hover:bg-[#4D65FF] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {status === "submitting" ? "Sending..." : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
