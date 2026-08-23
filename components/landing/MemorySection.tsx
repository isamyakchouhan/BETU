"use client";

import { motion } from "framer-motion";
import { Brain, Trash2, Download, Eye } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function MemorySection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="07 — AI memory"
          title={<>You decide what BETU remembers.</>}
          subtitle="Short-term context for natural conversation. Long-term memory only for what you approve — visible, editable and exportable, anytime."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-7"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-violet-deep/40 bg-violet-deep/20">
                <Brain size={20} className="text-violet-soft" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Memory Center
                </h3>
                <p className="text-xs text-white/50">
                  Short-term · Preferences · Commands · Personality
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { k: "Preference", v: "“Set your weather city to Pune.”" },
                { k: "Note", v: "“Remember that my sister's birthday is on Diwali.”" },
                { k: "Command", v: "Start Focus Mode → Enable Focus Mode" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-white/10 bg-white/4 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-violet-soft">
                      {m.k}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm italic text-white/75">{m.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass flex flex-col justify-between gap-8 rounded-3xl p-7 lg:col-span-3"
          >
            <div>
              <h3 className="font-display text-lg font-semibold">
                Your data, your rules.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                BETU never silently stores sensitive info. Add a memory, edit
                it, delete it, wipe everything, or export your data as a file.
                Full control, one tab away.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Eye, label: "View memory" },
                { icon: Trash2, label: "Delete item" },
                { icon: Download, label: "Export my data" },
                { icon: Trash2, label: "Clear all" },
              ].map((a) => (
                <div
                  key={a.label}
                  className="rounded-2xl border border-white/10 bg-white/4 p-4 text-center transition-colors hover:border-violet-soft/40"
                >
                  <a.icon size={18} className="mx-auto text-violet-soft" />
                  <p className="mt-2 text-xs text-white/65">{a.label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-4 text-sm text-emerald-200/90">
              🔐 Memory is stored locally in your browser, and every export /
              delete is immediate and transparent.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}