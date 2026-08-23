"use client";

import { motion } from "framer-motion";
import { Loader2, Send, Sparkle, Eraser } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AiCoreNoSSR from "@/components/core/AiCoreNoSSR";
import { useConversation } from "@/components/voice/useConversation";
import { MicButton } from "@/components/ui/MicButton";
import { StatusText } from "@/components/ui/StatusText";
import { Waveform } from "@/components/ui/Waveform";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { useBetu } from "@/lib/store";
import { cn } from "@/lib/utils";

export function TalkView() {
  const convo = useConversation({ persist: true });
  const store = useBetu();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const coreState = convo.state === "ready" ? "idle" : convo.state;
  const waveLevel = Math.max(convo.level, convo.speakLevel);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [convo.transcript.length]);

  const wakeActive = store.wakeWordEnabled;

  return (
    <div className="relative flex min-h-[100svh] flex-col bg-abyss">
      <div className="pointer-events-none fixed inset-0 bg-aurora opacity-60" />

      {/* top bar */}
      <header className="relative z-10 flex items-center justify-between px-6 pb-4 md:px-10">
        <div>
          <p className="font-display text-2xl font-bold tracking-wide">
            {store.aiName || "BETU"}
          </p>
          <p className="text-xs text-emerald-300">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
            Online{wakeActive ? ` · wake word “${store.wakeWord}” armed` : ""}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const next = !store.wakeWordEnabled;
              store.setWakeWordEnabled(next);
              if (next) convo.enableWakeWord();
              else convo.disableWakeWord();
            }}
            aria-pressed={wakeActive}
            title="Toggle wake word detection (browser-side phrase detection)"
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
              wakeActive
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                : "border-white/15 bg-white/5 text-white/55"
            )}
          >
            {wakeActive ? `● Wake: “${store.wakeWord}”` : "Wake word: Off"}
          </button>
          <DemoBadge />
          <button
            onClick={convo.resetTranscript}
            aria-label="Clear conversation"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <Eraser size={17} />
          </button>
        </div>
      </header>

      {/* center core */}
      <div className="relative z-0 flex items-center justify-center">
        <motion.div
          animate={coreState === "listening" ? { scale: [1, 1.025, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className="relative aspect-square w-[min(72vw,20rem)] md:w-[min(52vw,22rem)]"
        >
          <AiCoreNoSSR
            state={coreState as any}
            style={{ width: "100%", height: "100%" }}
          />
        </motion.div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3 pb-8">
        <StatusText state={convo.state} aiName="BETU" />
        <Waveform level={waveLevel} active={convo.state === "listening" || convo.state === "speaking"} />
      </div>

      {/* transcript — floats above mic */}
      <div className="relative z-10 mx-auto mb-6 max-w-2xl w-full px-6">
        <div
          className="no-scrollbar flex max-h-56 w-full flex-col gap-2.5 space-y-2 overflow-y-auto"
        >
          {convo.transcript.slice(-8).map((m) => (
            <div
              key={m.id}
              className={cn(
                "flex flex-col",
                m.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/40">
                {m.role === "user" ? "YOU" : "BETU"}
              </div>
              <div
                className={cn(
                  "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "user"
                    ? "max-w-[85%] border border-white/10 bg-white/8 text-white/90"
                    : "max-w-[85%] border border-violet-deep/30 bg-violet-deep/15 text-white"
                )}
              >
                {m.text}
                {m.action && m.executed ? (
                  <div className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                    <Sparkle size={12} /> {m.action}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* mic + input dock */}
      <div className="relative z-20 flex w-full flex-col items-center justify-center px-6 pb-28 gap-5">
        <MicButton
          listening={convo.listening}
          level={convo.level}
          onClick={convo.toggleListening}
          size="xl"
        />

        {!convo.supported.stt ? (
          <p className="text-center text-sm text-white/55">
            🎙️ Voice input isn&apos;t supported in this browser — type below
            and BETU will still talk with you.
          </p>
        ) : null}

        <form
          className="flex w-full max-w-xl gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) {
              convo.chatInput(draft);
              setDraft("");
            }
          }}
        >
          <label className="sr-only" htmlFor="talk-input">
            Type a message to BETU
          </label>
          <input
            id="talk-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message for BETU… (voice works too)"
            className="h-12 w-full rounded-2xl border border-white/12 bg-white/5 px-4 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-violet-soft/60"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-electric to-violet-deep text-white transition-transform hover:scale-105"
          >
            {convo.busy ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Send size={17} />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}