import Link from "next/link";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/agencyData";

export function FooterCTA() {
  return (
    <footer className="border-t border-white/10 bg-[#212121] pt-12 pb-4 text-white/70 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-sm pb-12 border-b border-white/10">
          <div className="flex items-center gap-6">
            <Link href="/#work" className="hover:text-white transition-colors">
              Projects
            </Link>
            <Link href="/#services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/#pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={getWhatsAppUrl("Hi VectraIt! Let's talk about a website.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <p className="text-xs text-white/50">© 2026 {SITE_CONFIG.name}</p>
        </div>

        {/* Giant lowercase brand wordmark like patricktischendorf.de */}
        <div aria-hidden="true" className="pt-6 select-none">
          <p className="text-[clamp(4.5rem,19vw,15rem)] font-semibold tracking-[-0.04em] leading-[0.82] text-white text-center">
            vectrait<span className="text-[#4D65FF]">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
