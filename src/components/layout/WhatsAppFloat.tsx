"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/agencyData";

export function WhatsAppFloat() {
  const url = getWhatsAppUrl(
    "Hi VectraIt! I visited your website and would like to discuss a website project."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VectraIt on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#212121] px-4 py-3 text-sm font-medium text-[#F7F7F7] shadow-xl transition hover:scale-105 hover:bg-[#4D65FF]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
