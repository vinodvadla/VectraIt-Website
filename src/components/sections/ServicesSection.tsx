"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const CORE_SERVICES = [
  {
    number: "01",
    title: "Web Design",
    description:
      "Clear visual hierarchy, modern typography, and conversion-focused layouts tailored to your brand—never generic templates.",
    points: ["Custom UI/UX Design", "Mobile-First Layouts", "Brand-Aligned Systems"],
  },
  {
    number: "02",
    title: "Development",
    description:
      "Clean, fast Next.js & TypeScript engineering paired with smooth GSAP scroll animations and interactive 3D details.",
    points: ["Next.js & React", "GSAP Scroll Motion", "3D & Interactive UI"],
  },
  {
    number: "03",
    title: "...and more",
    description:
      "Everything required to launch and win customers—WhatsApp booking, email lead routing, SEO setup, and ongoing support.",
    points: ["WhatsApp & Email Forms", "SEO & 95+ Speed", "Post-Launch Support"],
  },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(
          section.querySelectorAll(".service-col"),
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
      id="services"
      ref={sectionRef}
      className="bg-[#212121] py-24 sm:py-32 text-[#F7F7F7]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#F7F7F7]/60">
            Services
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
            How can we help you?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.number}
              className="service-col flex flex-col justify-between rounded-2xl border border-white/10 bg-[#2A2A2A]/60 p-8 transition hover:border-white/25"
            >
              <div>
                <span className="font-mono text-xs text-[#4D65FF]">
                  {service.number}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#F7F7F7]/75 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-8 space-y-2 border-t border-white/10 pt-5 text-xs font-mono text-[#F7F7F7]/80">
                {service.points.map((pt) => (
                  <li key={pt}>→ {pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Structured Tools & Technologies Strip */}
        <div className="mt-14 border-t border-white/10 pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#F7F7F7]/60 shrink-0">
            Tools &amp; Technologies
          </span>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "GSAP ScrollTrigger",
              "Three.js / WebGL",
              "Lenis",
              "Tailwind CSS",
              "Node.js",
              "Figma",
            ].map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-[#F7F7F7]/90 transition hover:border-[#4D65FF]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
