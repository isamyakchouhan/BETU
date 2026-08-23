"use client";

import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import AiCoreNoSSR from "@/components/core/AiCoreNoSSR";
import { useConversation } from "@/components/voice/useConversation";
import { MicButton } from "@/components/ui/MicButton";
import { StatusText } from "@/components/ui/StatusText";
import { Waveform } from "@/components/ui/Waveform";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "Hey BETU",
  "What can you do?",
  "I'm bored",
  "Set a timer for 5 minutes",
  "Start focus mode",
];

export default function LiveDemo() {
  const convo = useConversation({ persist: true });
  const [draft, setDraft] = useState("");
  const [showLog, setShowLog] = useState(true);

  const coreState = convo.state === "ready" ? "idle" : convo.state;
  const waveLevel = Math.max(convo.level, convo.speakLevel);

  return (
    <section id="demo" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-deep/40 to-transparent" />
      <div className="pointer-events-none absolute left-1/4 top-40 h-72 w-72 rounded-full bg-violet-deep/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="02 — Live voice demo"
          title={<>Talk to BETU. Right here.</>}
          subtitle="Press the mic and just talk. Watch the AI Core react — listening, thinking, speaking — and hear BETU answer out loud."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="glass relative mx-auto grid max-w-5xl overflow-hidden rounded-[28px] md:grid-cols-2"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-soft/50 to-transparent" />

          {/* LEFT — core + status */}
          <div className="relative flex flex-col items-center justify-center border-b border-white/10 p-8 md:border-b-0 md:border-r">
            <div className="pointer-events-none absolute inset-0 bg-aurora opacity-60" />
            <motion.div
              animate={coreState === "listening" ? { scale: [1, 1.02, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
              className="relative aspect-square w-64 md:w-80"
            >
              <AiCoreNoSSR
                state={coreState as any}
                style={{ width: "100%", height: "100%" }}
              />
            </motion.div>
            <div className="relative -mt-6">
              <StatusText state={convo.state} aiName="BETU" />
            </div>
            <div className="relative mt-3">
              <Waveform
                level={waveLevel}
                active={convo.state === "listening" || convo.state === "speaking"}
              />
            </div>
          </div>

          {/* RIGHT — controls */}
          <div className="relative flex flex-col items-center justify-center gap-6 p-8">
            <div className="flex w-full items-center justify-between">
              <DemoBadge />
              <button
                onClick={() => setShowLog((v) => !v)}
                className="text-xs uppercase tracking-wider text-white/50 hover:text-white"
              >
                {showLog ? "Hide log" : "Show log"}
              </button>
            </div>

            <MicButton
              listening={convo.listening}
              level={convo.level}
              onClick={convo.toggleListening}
              size="xl"
            />

            {!convo.supported.stt ? (
              <p className="text-center text-sm text-white/55">
                🎙️ Voice input isn&apos;t supported here — type below and BETU
                will still answer out loud.
              </p>
            ) : null}

            <p className="text-center text-sm text-white/55">
              {convo.state === "ready"
                ? "Tap the mic or type below."
                : convo.state === "listening"
                  ? "Listening — speak now."
                  : convo.state === "thinking"
                    ? "..."
                    : "Speaking…"}
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => convo.chatInput(s)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/65 backdrop-blur transition-colors hover:border-violet-soft/40 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              className="flex w-full gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (draft.trim()) {
                  convo.chatInput(draft);
                  setDraft("");
                }
              }}
            >
              <label className="sr-only" htmlFor="demo-input">
                Type a message to BETU
              </label>
              <input
                id="demo-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Or type here…"
                className="h-11 w-full rounded-xl border border-white/12 bg-white/5 px-4 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-violet-soft/60"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-electric to-violet-deep text-white transition-transform hover:scale-105"
              >
                {convo.busy ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>

            {showLog ? (
              <div className="no-scrollbar max-h-44 w-full space-y-2.5 overflow-y-auto">
                {convo.transcript.slice(-6).map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "rounded-2xl px-4 py-2 text-sm",
                      m.role === "user"
                        ? "ml-auto max-w-[85%] border border-white/10 bg-white/8"
                        : "mr-auto max-w-[85%] border border-violet-deep/30 bg-violet-deep/15"
                    )}
                  >
                    <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                      {m.role === "user" ? "You" : "BETU"}
                    </div>
                    {m.text}
                    {m.action && m.executed ? (
                      <div className="mt-1.5 font-mono text-[11px] text-emerald-300/90">
                        ⚡ {m.action}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            {convo.toasts.map((t) => (
              <div
                key={t.id}
                className="pointer-events-none absolute bottom-4 right-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200 backdrop-blur"
              >
                {t.text}
              </div>
            ))}
          </div>

          {/* ★RIGHT★ */}
        </motion.div>
      </div>
    </section>
  );
}