"use client";

import type { VoiceState } from "@/lib/types";

export const STATUS_TEXT: Record<VoiceState, string> = {
  ready: "BETU is ready.",
  listening: "I'm listening...",
  thinking: "Let me think...",
  speaking: "BETU is speaking...",
  offline: "BETU is offline.",
  error: "Something went wrong.",
};

export const STATUS_COLOR: Record<VoiceState, string> = {
  ready: "text-white/80",
  listening: "text-electric-soft",
  thinking: "text-violet-soft",
  speaking: "text-violet-soft",
  offline: "text-white/40",
  error: "text-amber-300",
};

export function StatusText({
  state,
  aiName,
  className,
}: {
  state: VoiceState;
  aiName?: string;
  className?: string;
}) {
  const text = STATUS_TEXT[state].replace(
    "BETU",
    state === "ready" || state === "speaking" || state === "offline"
      ? aiName ?? "BETU"
      : "BETU"
  );
  return (
    <div
      className={`text-center font-display text-lg font-semibold tracking-wide md:text-xl ${STATUS_COLOR[state]} ${className ?? ""}`}
      role="status"
      aria-live="polite"
    >
      {text}
    </div>
  );
}