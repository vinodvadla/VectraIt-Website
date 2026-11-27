"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

const HERO_LINES = [
  { text: "Web Design", italicWord: "" },
  { text: "& Interactive", italicWord: "&" },
  { text: "Development", italicWord: "" },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 70,
        opacity: 0,
        stagger: 0.1,
        duration: 0.95,
        ease: "power3.out",
      });
      gsap.from(".hero-cta", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.35,
        ease: "power3.out",
      });
    }, sectionRef);

    if (window.matchMedia("(pointer: coarse)").matches) {
      return () => ctx.revert();
    }

    // Magnetic per-letter repulsion
    const heading = headingRef.current;
    const letters = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>(".magnetic-letter"))
      : [];

    const onMouseMove = (e: MouseEvent) => {
      const mx = e.clientX;
      const my = e.clientY;
      letters.forEach((letter) => {
        const rect = letter.getBoundingClientRect();
        const dx = mx - (rect.left + rect.width / 2);
        const dy = my - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          const force = (1 - dist / 150) * 20;
          const angle = Math.atan2(dy, dx);
          letter.style.transform = `translate3d(${-Math.cos(angle) * force}px, ${-Math.sin(angle) * force}px, 0) rotate(${(-Math.cos(angle) * force) / 2}deg)`;
        } else {
          letter.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
        }
      });
    };

    const onMouseLeave = () => {
      letters.forEach((letter) => {
        letter.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
      });
    };

    heading?.addEventListener("mousemove", onMouseMove);
    heading?.addEventListener("mouseleave", onMouseLeave);

    // Magnetic CTA pull
    const cta = ctaRef.current;
    const onCtaMove = (e: MouseEvent) => {
      if (!cta) return;
      const r = cta.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
      gsap.to(cta, { x, y, duration: 0.3, ease: "power2.out" });
    };
    const onCtaLeave = () => {
      if (!cta) return;
      gsap.to(cta, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.4)" });
    };

    cta?.addEventListener("mousemove", onCtaMove);
    cta?.addEventListener("mouseleave", onCtaLeave);

    return () => {
      ctx.revert();
      heading?.removeEventListener("mousemove", onMouseMove);
      heading?.removeEventListener("mouseleave", onMouseLeave);
      cta?.removeEventListener("mousemove", onCtaMove);
      cta?.removeEventListener("mouseleave", onCtaLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F7F7F7] px-6 pt-32 pb-8 text-[#212121]"
    >
      {/* Subtle architectural radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full bg-gradient-to-tr from-[#4D65FF]/10 via-white/60 to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center text-center">
        <p className="hero-cta mb-6 text-xs font-mono uppercase tracking-[0.25em] text-[#6B6B6B]">
          VectraIt Studio — Digital Craft
        </p>

        <h1
          ref={headingRef}
          className="cursor-default select-none text-[clamp(3.3rem,9.5vw,8.8rem)] font-semibold tracking-[-0.04em] leading-[0.94] text-[#212121]"
        >
          {HERO_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="hero-line block whitespace-nowrap">
              {line.text.split("").map((char, charIdx) => {
                const isAmpersand = line.italicWord === "&" && charIdx === 0;
                return (
                  <span
                    key={charIdx}
                    className={`magnetic-letter inline-block whitespace-pre transition-transform duration-700 ease-[cubic-bezier(0.18,1.55,0.3,1)] ${
                      isAmpersand
                        ? "font-[family-name:var(--font-instrument-serif)] italic font-normal text-[#4D65FF] pr-2"
                        : ""
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <div className="hero-cta mt-12 flex flex-wrap items-center justify-center gap-5">
          <Link
            ref={ctaRef}
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[#212121] pl-7 pr-3 py-3 text-sm sm:text-base font-medium text-[#F7F7F7] transition-colors duration-300 hover:bg-[#4D65FF]"
          >
            <span>Start a project</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="#work"
            className="text-sm font-medium text-[#212121] underline decoration-[#212121]/30 underline-offset-8 transition hover:text-[#4D65FF] hover:decoration-[#4D65FF]"
          >
            Explore work
          </Link>
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#212121]/10 pt-5 text-xs font-mono uppercase tracking-[0.16em] text-[#6B6B6B]">
        <span>Based in India • Global Delivery</span>
        <span className="hidden sm:inline">Scroll to explore ↓</span>
        <span>3–5 Day Sprints</span>
      </div>
    </section>
  );
}
