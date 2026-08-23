"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Waveform({
  level,
  active,
  color = "#8b5cf6",
  bars = 24,
  className,
}: {
  level: number;
  active: boolean;
  color?: string;
  bars?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("flex h-10 items-center justify-center gap-[3px]", className)}
      aria-hidden
    >
      {Array.from({ length: bars }).map((_, i) => {
        const factor = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.87 + 1.2));
        const h = active ? Math.max(2, level * 30 * factor + 2) : 3;
        return (
          <motion.span
            key={i}
            animate={{ height: h }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-[3px] rounded-full"
            style={{
              background: color,
              opacity: active ? 0.4 + level * 0.6 : 0.16,
              boxShadow: active
                ? `0 0 8px ${color}, 0 0 ${2 + level * 14}px ${color}`
                : "none",
            }}
          />
        );
      })}
    </div>
  );
}