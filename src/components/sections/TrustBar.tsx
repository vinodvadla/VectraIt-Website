"use client";

import { TECH_MARQUEE } from "@/data/agencyData";

export function TrustBar() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <section
      aria-label="Capabilities and stack"
      className="bg-[#212121] py-3.5 overflow-hidden"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {items.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="flex items-center gap-10 text-xs font-mono uppercase tracking-[0.2em] text-[#F7F7F7]/85"
          >
            <span>{tech}</span>
            <span className="h-1 w-1 rounded-full bg-[#4D65FF]" />
          </div>
        ))}
      </div>
    </section>
  );
}
