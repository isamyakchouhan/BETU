"use client";

import { motion } from "framer-motion";
import { PersonStanding, Sparkle } from "lucide-react";
import { useBetu } from "@/lib/store";
import { PERSONALITIES } from "@/lib/voices";
import { cn } from "@/lib/utils";

export default function PersonalityPage() {
  const store = useBetu();
  const p = store.personality;

  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-4">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          BETU&apos;s personality
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Pick how your companion talks. Choose a built-in tone or write your
          own behaviour guide.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PERSONALITIES.map((o, i) => (
          <motion.button
            key={o.id}
            type="button"
            onClick={() => store.setPersonality(o.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.04, 0.35) }}
            className={cn(
              "glass rounded-2xl p-5 text-left transition-all duration-300",
              p === o.id
                ? "border-violet-soft/60 shadow-glow-violet"
                : "hover:border-white/20"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{o.emoji}</span>
              <span
                className={cn(
                  "relative h-4 w-4 rounded-full transition-colors",
                  p === o.id
                    ? "bg-violet-deep shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                    : "border border-white/30 bg-white/20"
                )}
              />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">{o.label}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">
              {o.blurb}
            </p>
            <p className="mt-3 font-mono text-[11px] text-violet-soft/80">
              {o.tone}
            </p>
          </motion.button>
        ))}
      </div>

      {/* custom */}
      <div className="mt-8 glass rounded-3xl p-6">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-violet-deep/40 bg-violet-deep/20">
            <PersonStanding size={20} className="text-violet-soft" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold">Custom personality</h2>
            <p className="text-xs text-white/55">
              Active when “Custom” is selected above.
            </p>
          </div>
        </div>
        <textarea
          value={store.customPersonality}
          onChange={(e) => store.setCustomPersonality(e.target.value)}
          rows={4}
          aria-label="Custom personality description"
          placeholder="Describe how you want your AI to behave, e.g. Talk casually, keep answers short and use Hinglish."
          className="field-input mt-4 resize-none py-2.5"
        />
      </div>

      <div className="mt-6 rounded-2xl border border-violet-deep/30 bg-violet-deep/10 p-5">
        <p className="text-sm text-white/70 italic">
          ✨ BETU maintains the selected personality consistently across every
          conversation — warm, human and never like a customer-support bot.
        </p>
      </div>
    </div>
  );
}