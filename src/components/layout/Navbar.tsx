"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Projects", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#212121]/10 bg-[#F7F7F7]/85 backdrop-blur-md py-3.5"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-[#212121]"
        >
          vectra
          <span className="font-[family-name:var(--font-instrument-serif)] italic font-normal text-[#4D65FF] text-2xl">
            it.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#555555]">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-[#212121] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#4D65FF] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B6B6B]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4D65FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4D65FF]" />
            </span>
            Available
          </span>

          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#212121] pl-4 pr-2 py-2 text-xs font-medium text-[#F7F7F7] transition-colors duration-300 hover:bg-[#4D65FF]"
          >
            <span>Let&apos;s start</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden rounded-full border border-[#212121]/15 bg-white/70 p-2 text-[#212121] backdrop-blur-sm"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-2 mx-4 rounded-2xl border border-[#212121]/10 bg-[#F7F7F7]/95 backdrop-blur-lg px-6 py-5 space-y-4 shadow-xl">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-[#212121] hover:text-[#4D65FF]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#212121] px-5 py-3 text-sm font-medium text-[#F7F7F7] hover:bg-[#4D65FF]"
          >
            Let&apos;s start
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
