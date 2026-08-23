"use client";

import { motion } from "framer-motion";
import {
  KeyRound,
  ShieldCheck,
  FileDown,
  EyeOff,
  Lock,
  Fingerprint,
  Mic,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ITEMS = [
  {
    icon: Lock,
    t: "Server-side keys",
    d: "AI, STT and TTS credentials live only in API routes. Your browser never sees a secret.",
  },
  {
    icon: Fingerprint,
    t: "Secure sessions & OAuth",
    d: "Authenticated sessions and OAuth flows that keep integrations safe and revocable.",
  },
  {
    icon: EyeOff,
    t: "Voice consent",
    d: "Custom voice creation requires explicit confirmation that you own the voice or have permission.",
  },
  {
    icon: FileDown,
    t: "Data export & deletion",
    d: "Export everything as JSON, or delete memories and full data instantly.",
  },
  {
    icon: Mic,
    t: "No hidden always-on mic",
    d: "Wake word is opt-in. Nothing transmits unless you're talking to BETU.",
  },
  {
    icon: ShieldCheck,
    t: "Command confirmation",
    d: "Consequential actions always ask. Voice commands can never bypass security controls.",
  },
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-1/4 top-24 h-80 w-80 rounded-full bg-violet-deep/12 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="09 — Privacy & security"
          title={<>Built like a companion. Secured like a vault.</>}
          subtitle="Conversations stay yours. Keys stay on the server. Control stays with you."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-violet-soft/40"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-violet-deep/40 bg-violet-deep/20">
                <c.icon size={20} className="text-violet-soft" />
              </div>
              <h3 className="mt-4 font-display font-semibold">{c.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                {c.d}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}