"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const playClick = () => {
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContext();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          ctx.resume();
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.045);

        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch {
        // Ignore audio errors if blocked by browser policy
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) {
        playClick();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [enabled]);

  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      aria-label={enabled ? "Mute UI sound" : "Enable subtle UI sound"}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#090D16]/15 bg-white/70 px-3 py-1.5 text-xs font-mono text-[#090D16] transition hover:border-[#002FA7] hover:text-[#002FA7]"
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-[#002FA7]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#4B5565]" />
      )}
      <span className="hidden sm:inline">{enabled ? "Sound On" : "Sound Off"}</span>
    </button>
  );
}
