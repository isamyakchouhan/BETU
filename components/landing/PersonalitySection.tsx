"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONALITIES } from "@/lib/voices";

export default function PersonalitySection() {
  return (
    <section id="personality" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-1/5 top-32 h-80 w-80 rounded-full bg-violet-deep/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="04 — Personality"
          title={<>Make BETU behave your way.</>}
          subtitle="Nine built-in personalities — or describe exactly how you want your AI to talk. BETU holds the tone, consistently."
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {PERSONALITIES.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
              className="glass group relative overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-violet-soft/40"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-violet-deep/20 blur-2xl transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="text-2xl">{p.emoji}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">
                {p.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                {p.blurb}
              </p>
            </motion.div>
          ))}
        </div>

        {/* custom personality highlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass mt-8 flex flex-col items-start gap-4 rounded-3xl p-6 md:flex-row md:items-center"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-violet-deep/40 bg-violet-deep/20 text-xl">
            ✨
          </div>
          <div className="flex-1">
            <p className="font-display text-lg font-semibold">Custom personality</p>
            <p className="mt-1 text-sm text-white/60">
              “Talk casually, keep answers short and use Hinglish.” — BETU
              follows your instructions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}