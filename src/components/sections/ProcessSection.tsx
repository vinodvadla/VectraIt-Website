"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROCESS_STEPS } from "@/data/agencyData";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(
          section.querySelectorAll(".process-card"),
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

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-white py-24 sm:py-32 text-[#212121] border-y border-[#212121]/8"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#6B6B6B]">
            Process
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#212121]">
            How we go live in 3–5 days
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="process-card rounded-2xl border border-[#212121]/10 bg-[#F7F7F7] p-6"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#4D65FF] font-semibold">{item.step}</span>
                <span className="text-[#6B6B6B]">{item.duration}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#212121]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#6B6B6B] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
