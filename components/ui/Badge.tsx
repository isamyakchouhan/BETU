import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "violet" | "electric" | "success" | "warn" | "neutral";

const tones: Record<Tone, string> = {
  violet: "bg-violet-deep/20 text-violet-soft border-violet-deep/30",
  electric: "bg-sky-500/15 text-electric-soft border-sky-400/30",
  success: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  warn: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  neutral: "bg-white/8 text-white/70 border-white/15",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}