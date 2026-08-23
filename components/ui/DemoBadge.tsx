"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Clearly labelled demo badge — honesty, no pretend. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      title="No AI / speech API keys are configured. BETU is running its fully functional local engine with browser speech."
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-xl",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
      </span>
      Demo Mode
    </motion.span>
  );
}