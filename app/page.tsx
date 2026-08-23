import type { Metadata } from "next";
import LandingNav from "@/components/landing/LandingNav";
import Hero from "@/components/landing/Hero";
import LiveDemo from "@/components/landing/LiveDemo";
import HowItWorks from "@/components/landing/HowItWorks";
import PersonalitySection from "@/components/landing/PersonalitySection";
import VoiceSection from "@/components/landing/VoiceSection";
import CommandsSection from "@/components/landing/CommandsSection";
import MemorySection from "@/components/landing/MemorySection";
import IntegrationsSection from "@/components/landing/IntegrationsSection";
import PrivacySection from "@/components/landing/PrivacySection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "BETU — Your Voice. Your Companion.",
  description:
    "BETU is a customizable AI voice companion that listens, understands, remembers and talks with you naturally.",
  alternates: { canonical: "/" },
};

export default function LandingPage() {
  return (
    <main className="relative w-full overflow-x-clip bg-abyss">
      <LandingNav />
      <Hero />
      <LiveDemo />
      <HowItWorks />
      <PersonalitySection />
      <VoiceSection />
      <CommandsSection />
      <MemorySection />
      <IntegrationsSection />
      <PrivacySection />
      <FinalCTA />
      <Footer />
    </main>
  );
}