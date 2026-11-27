"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.to(counter, {
      val: 100,
      duration: 0.9,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(counter.val)),
    }).to(overlayRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.75,
      ease: "power4.inOut",
      delay: 0.1,
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111110] px-6 py-8 sm:px-12 sm:py-10 text-[#EAE6DE] border-b border-[#EAE6DE]/15"
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-[#8C877E]">
        <span>VectraIt</span>
        <span>Digital Craft</span>
      </div>

      <div className="flex items-end justify-between">
        <span className="font-[family-name:var(--font-instrument-serif)] text-3xl sm:text-5xl text-[#EAE6DE]">
          Websites built with{" "}
          <span className="italic text-[#C2AE8E]">quiet precision</span>
        </span>
        <span className="font-mono text-5xl sm:text-8xl font-medium tracking-tighter tabular-nums text-[#C2AE8E]">
          {String(count).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}
