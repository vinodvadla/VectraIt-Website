"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const layer = layerRef.current;
    if (!section || !layer) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        layer,
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.7,
            refreshPriority: 1,
          },
        }
      );
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EAE6DE] text-[#111110] py-24 lg:py-32 border-b border-[#111110]/12"
    >
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-[#7A756D] mb-12">
          <span>01 / 07 · Statement</span>
          <span>Digital Architecture</span>
        </div>

        {/* Inline pill images inside giant serif statement */}
        <p className="font-[family-name:var(--font-instrument-serif)] text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.08] tracking-[-0.02em] text-[#111110]">
          We don&apos;t build{" "}
          <span className="inline-block align-middle mx-1 h-[0.75em] w-[1.8em] overflow-hidden rounded-full border border-[#111110]/15">
            <img
              src="/images/case-novapay.jpg"
              alt="Custom interface design"
              className="h-full w-full object-cover"
            />
          </span>{" "}
          generic templates. We engineer{" "}
          <span className="inline-block align-middle mx-1 h-[0.75em] w-[1.4em] overflow-hidden rounded-full border border-[#111110]/15">
            <img
              src="/images/case-velour.jpg"
              alt="Editorial mobile experience"
              className="h-full w-full object-cover"
            />
          </span>{" "}
          digital{" "}
          <span className="inline-block align-middle mx-1 h-[0.75em] w-[1.7em] overflow-hidden rounded-full border border-[#111110]/15">
            <img
              src="/images/hero-studio.jpg"
              alt="Studio craftsmanship"
              className="h-full w-full object-cover"
            />
          </span>{" "}
          flagships.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-[#111110]/15 pt-8">
          <div className="md:col-span-4 text-xs font-mono uppercase tracking-wider text-[#7A756D]">
            Built for clarity
            <br />
            <span className="text-[#111110]">Engineered for speed</span>
          </div>
          <p className="md:col-span-6 text-base sm:text-lg text-[#111110]/80 leading-relaxed">
            Close enough to your customers&apos; instincts to convert immediately.
            Distinctive enough that no one mistakes your brand for a competitor.
          </p>
          <div className="md:col-span-2 text-right font-mono text-xs text-[#7A756D]">
            STATEMENT.TXT
          </div>
        </div>
      </div>

      {/* Pinned Dark Layer Reveal on Scroll */}
      <div
        ref={layerRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute inset-0 z-20 flex-col justify-between bg-[#111110] px-12 py-20 text-[#EAE6DE] opacity-0"
      >
        <img
          src="/images/hero-studio.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 flex justify-between text-xs font-mono uppercase tracking-[0.2em] text-[#C2AE8E]">
          <span>VectraIt · Studio Standard</span>
          <span>60 FPS · 0.7s Load</span>
        </div>

        <p className="relative z-10 font-[family-name:var(--font-instrument-serif)] text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.05] max-w-5xl">
          Presence is not an accident.{" "}
          <span className="italic text-[#C2AE8E]">It is a design decision.</span>
        </p>

        <div className="relative z-10 flex justify-between text-xs font-mono uppercase tracking-wider text-[#8C877E]">
          <span>Typography · Motion · Structure · Conversion</span>
          <span>STUDIO_LAYER.JPG</span>
        </div>
      </div>
    </section>
  );
}
