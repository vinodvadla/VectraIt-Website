"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CASE_STUDIES } from "@/data/agencyData";

export function WorkSection() {
  const followerRef = useRef<HTMLDivElement>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  useEffect(() => {
    const follower = followerRef.current;
    if (!follower) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const xTo = gsap.quickTo(follower, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(follower, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX - 180);
      yTo(e.clientY - 120);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="work"
      className="bg-[#F7F7F7] py-24 sm:py-32 text-[#212121]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#212121]">
            Selected Projects
          </h2>
          <span className="hidden sm:inline text-xs font-mono uppercase tracking-[0.18em] text-[#6B6B6B]">
            Hover to preview
          </span>
        </div>

        <div className="group/list divide-y divide-[#212121]/25 border-t border-b border-[#212121]/25">
          {CASE_STUDIES.map((study, idx) => {
            const isEven = idx % 2 === 1;
            const shortName = study.title.split("—")[0].trim().toUpperCase();

            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                onMouseEnter={() => setHoveredImage(study.image)}
                onMouseLeave={() => setHoveredImage(null)}
                className="group block py-8 sm:py-12 transition-opacity duration-300 group-hover/list:opacity-35 hover:!opacity-100"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {isEven ? (
                    <>
                      <h3 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.03em] text-[#212121] transition-transform duration-300 group-hover:translate-x-3">
                        {shortName}
                      </h3>
                      <div className="flex items-center gap-6 text-sm font-mono text-[#6B6B6B]">
                        <span>{study.category}</span>
                        <span className="text-[#4D65FF] font-medium">
                          0{idx + 1}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-6 text-sm font-mono text-[#6B6B6B]">
                        <span className="text-[#4D65FF] font-medium">
                          0{idx + 1}
                        </span>
                        <span>{study.category}</span>
                      </div>
                      <h3 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.03em] text-[#212121] sm:text-right transition-transform duration-300 group-hover:-translate-x-3">
                        {shortName}
                      </h3>
                    </>
                  )}
                </div>

                {/* Mobile inline preview */}
                <div className="mt-5 overflow-hidden rounded-xl lg:hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop Cursor-Following Preview */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[360px] aspect-[16/11] overflow-hidden rounded-2xl bg-[#212121] shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.65,0.1,0,1)] ${
          hoveredImage ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      >
        {hoveredImage && (
          <div className="relative h-full w-full">
            <img
              src={hoveredImage}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-[#212121]/85 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white backdrop-blur-sm">
              View Case →
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
