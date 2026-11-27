"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Check, MessageCircle, ArrowRight } from "lucide-react";
import { PRICING_PLANS, getWhatsAppUrl } from "@/data/agencyData";

interface PricingSectionProps {
  onSelectPlan?: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(
          section.querySelectorAll(".price-card"),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: "power3.out",
          }
        );
        observer.disconnect();
      },
      { threshold: 0.08 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleSelectPlan = (planLabel: string) => {
    onSelectPlan?.(planLabel);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="bg-[#F7F7F7] py-24 sm:py-32 text-[#212121]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#6B6B6B]">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#212121]">
            Clear packages. Fast launch.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Go live in 3 to 5 days with fixed pricing, or book a custom build.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`price-card flex flex-col justify-between rounded-2xl border p-8 transition-all ${
                plan.highlighted
                  ? "border-[#212121] bg-[#212121] text-[#F7F7F7] shadow-xl"
                  : "border-[#212121]/10 bg-white text-[#212121]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-mono ${
                      plan.highlighted
                        ? "bg-white/10 text-[#F7F7F7]"
                        : "bg-[#F7F7F7] text-[#212121]"
                    }`}
                  >
                    {plan.turnaround}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span
                      className={`text-xs ${
                        plan.highlighted ? "text-white/60" : "text-[#6B6B6B]"
                      }`}
                    >
                      one-time
                    </span>
                  )}
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    plan.highlighted ? "text-white/75" : "text-[#6B6B6B]"
                  }`}
                >
                  {plan.description}
                </p>

                <ul
                  className={`mt-6 space-y-2.5 border-t pt-6 ${
                    plan.highlighted ? "border-white/15" : "border-[#212121]/10"
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-[#4D65FF]" : "text-[#212121]"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5 pt-4">
                <a
                  href={getWhatsAppUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition ${
                    plan.highlighted
                      ? "bg-[#F7F7F7] text-[#212121] hover:bg-[#4D65FF] hover:text-white"
                      : "bg-[#212121] text-[#F7F7F7] hover:bg-[#4D65FF]"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Book on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectPlan(`${plan.name} (${plan.price} • ${plan.turnaround})`)
                  }
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                    plan.highlighted
                      ? "border-white/20 text-white hover:bg-white/10"
                      : "border-[#212121]/15 text-[#212121] hover:border-[#212121]"
                  }`}
                >
                  Send brief via email
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
