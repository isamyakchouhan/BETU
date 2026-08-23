"use client";

import { motion } from "framer-motion";
import { Terminal, Zap, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const FLOW = [
  "MICROPHONE",
  "SPEECH-TO-TEXT",
  "INTENT DETECTION",
  "COMMAND ROUTER",
  "ACTION",
  "BETU RESPONSE",
];

export default function CommandsSection() {
  return (
    <section id="commands" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-1/4 top-40 h-72 w-72 rounded-full bg-violet-deep/15 blur-[110px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="06 — Custom commands"
          title={<>Teach BETU what to do.</>}
          subtitle="Build voice commands in seconds. Sensitive actions always ask for confirmation first."
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* command example */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-7"
          >
            <div className="mb-5 flex items-center gap-2">
              <Terminal size={18} className="text-violet-soft" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-soft">
                Command Builder
              </span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white/30" />
                <div>
                  <p className="text-white/45">Command name</p>
                  <p className="font-medium">Start Focus Mode</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white/30" />
                <div>
                  <p className="text-white/45">Trigger phrase</p>
                  <p className="font-medium">“Start my focus mode.”</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white/30" />
                <div>
                  <p className="text-white/45">Action</p>
                  <p className="font-medium">Enable Focus Mode</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white/30" />
                <div>
                  <p className="text-white/45">BETU response</p>
                  <p className="font-medium">“Done. Focus mode is on.”</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-violet-deep/30 bg-violet-deep/10 p-4">
              <p className="text-[13px] italic text-white/70">
                “You asked me to delete this file. Should I continue?”
              </p>
              <p className="mt-1 text-[13px] text-emerald-300">
                → “Yes.” → done, and only then.
              </p>
            </div>
          </motion.div>

          {/* pipeline */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {FLOW.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-2"
                >
                  <span className="glass rounded-xl px-3.5 py-2 font-mono text-[11px] tracking-wide text-white/75">
                    {i === 0 && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                    {f}
                  </span>
                  {i < FLOW.length - 1 ? (
                    <span className="text-violet-deep/60">→</span>
                  ) : null}
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid gap-3">
              {[
                { icon: Zap, t: "Built-in actions", d: "Websites, search, timer, reminder, notes, calendar, music, weather, focus mode, smart devices." },
                { icon: ShieldCheck, t: "Permission checks", d: "Confirmation required for sensitive, irreversible or consequential actions — always." },
                { icon: Terminal, t: "Command router", d: "Every utterance routes through STT → intent detection → custom commands before conversational AI." },
              ].map((c) => (
                <div key={c.t} className="glass flex items-start gap-4 rounded-2xl p-4">
                  <c.icon size={20} className="mt-0.5 shrink-0 text-violet-soft" />
                  <div>
                    <p className="font-display font-semibold">{c.t}</p>
                    <p className="mt-1 text-sm text-white/60">{c.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/dashboard">
                <Button variant="secondary">Open Command Builder</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}