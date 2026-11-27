"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECH_MARQUEE } from "@/data/agencyData";

gsap.registerPlugin(ScrollTrigger);

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const marqueeItems = [...TECH_MARQUEE, ...TECH_MARQUEE];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = imgRef.current;
    const section = sectionRef.current;
    if (!img || !section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -8, scale: 1.14 },
        {
          yPercent: 8,
          scale: 1.14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#F7F7F7] pb-16 sm:pb-24 text-[#212121]"
    >
      {/* Seamless continuous tech & craft marquee */}
      <div className="mb-16 border-y border-[#212121]/10 bg-white/60 py-5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xl sm:text-3xl font-semibold tracking-tight text-[#212121]">
          {marqueeItems.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span>{item}</span>
              <span className="font-[family-name:var(--font-instrument-serif)] italic font-normal text-[#4D65FF]">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-[#212121]">
            Hi, we&apos;re{" "}
            <span className="font-[family-name:var(--font-instrument-serif)] italic font-normal text-[#4D65FF] text-3xl sm:text-4xl">
              VectraIt
            </span>
            .
          </p>
          <p className="text-lg sm:text-xl text-[#555555] leading-relaxed">
            We design and develop fast, future-ready websites for businesses where
            usability, motion, and conversion matter equally—delivered in 3 to 5 days.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-[#212121] aspect-[16/11] shadow-2xl">
            <img
              ref={imgRef}
              src="/images/hero-studio.jpg"
              alt="VectraIt studio workspace"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
