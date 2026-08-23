"use client";

import { motion } from "framer-motion";
import { MessageCircle, PenTool, Shapes } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    n: "01",
    icon: PenTool,
    title: "Name it",
    body: "Give your AI a name. Keep classics like BETU, Nova, Astra, Echo or Luna — or invent your own.",
  },
  {
    n: "02",
    icon: Shapes,
    title: "Shape it",
    body: "Pick its personality, choose a premium male or female voice, and teach it custom commands.",
  },
  {
    n: "03",
    icon: MessageCircle,
    title: "Talk to it",
    body: "Say “Hey BETU” and start the conversation. It listens, remembers and talks back, your way.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-1/4 top-24 h-64 w-64 rounded-full bg-electric/10 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="03 — How it works"
          title={<>Name it. Shape it. Talk to it.</>}
          subtitle="Three steps between you and your personal AI companion."
        />

        <div className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line */}
          <div className="pointer-events-none absolute left-1/2 top-10 hidden h-px w-full -translate-x-1/2 bg-gradient-to-r from-violet-deep/10 via-violet-deep/60 to-violet-deep/10 md:block" />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.14 }}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="glass relative z-10 grid h-20 w-20 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 group-hover:shadow-glow-violet">
                <s.icon size={30} className="text-violet-soft" />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border border-violet-deep/40 bg-midnight font-mono text-[11px] font-bold text-violet-soft">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}