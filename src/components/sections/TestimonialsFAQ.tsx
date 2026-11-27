"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/agencyData";

export function TestimonialsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F7F7F7] py-24 sm:py-32 text-[#212121]">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#6B6B6B]">
            FAQ
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#212121]">
            Common questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Answers about our launch timelines, pricing, and ongoing support.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#212121]/10 border-y border-[#212121]/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-[#212121] hover:text-[#4D65FF] transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6B6B6B] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#4D65FF]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
