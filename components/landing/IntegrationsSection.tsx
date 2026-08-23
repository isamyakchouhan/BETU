"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const INTEGRATIONS = [
  { name: "Google Calendar", emoji: "📅", desc: "Read & show your calendar" },
  { name: "Spotify", emoji: "🎧", desc: "Start & pause your music" },
  { name: "YouTube", emoji: "▶️", desc: "Play videos by command" },
  { name: "Weather", emoji: "🌤️", desc: "Live forecasts by voice" },
  { name: "Notes", emoji: "📝", desc: "Create & search notes" },
  { name: "Reminders", emoji: "⏰", desc: "Never miss a thing" },
  { name: "Email", emoji: "✉️", desc: "Compose & summarize" },
  { name: "Smart Home", emoji: "🏠", desc: "Control supported devices" },
];

export default function IntegrationsSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/4 top-40 h-72 w-72 rounded-full bg-electric/10 blur-[110px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="08 — Integrations"
          title="Connect the services you already love."
          subtitle="OAuth-first, with keys kept strictly on the server — never in your browser."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {INTEGRATIONS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-violet-soft/40 hover:shadow-glow-violet"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-deep/15 blur-2xl" />
              <div className="text-3xl">{s.emoji}</div>
              <h3 className="mt-3 font-display font-semibold">{s.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/55">
                {s.desc}
              </p>
              <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white/45">
                Secure OAuth
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}