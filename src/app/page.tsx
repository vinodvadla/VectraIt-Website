"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsFAQ } from "@/components/sections/TestimonialsFAQ";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterCTA } from "@/components/sections/FooterCTA";

export default function HomePage() {
  const [selectedPlan, setSelectedPlan] = useState("");

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#212121]">
      <Navbar />
      <main>
        <HeroSection />
        <IntroSection />
        <WorkSection />
        <ServicesSection />
        <PricingSection onSelectPlan={setSelectedPlan} />
        <ProcessSection />
        <TestimonialsFAQ />
        <ContactSection selectedPlan={selectedPlan} />
      </main>
      <FooterCTA />
    </div>
  );
}
