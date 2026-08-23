"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";

export function MicButton({
  listening,
  level = 0,
  disabled,
  onClick,
  size = "lg",
}: {
  listening: boolean;
  level?: number;
  disabled?: boolean;
  onClick: () => void;
  size?: "md" | "lg" | "xl";
}) {
  const dims =
    size === "xl" ? "h-24 w-24" : size === "lg" ? "h-20 w-20" : "h-16 w-16";
  const iconSize = size === "xl" ? 44 : size === "lg" ? 36 : 28;
  const ringSize = size === "xl" ? 130 : size === "lg" ? 108 : 88;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={listening ? "Stop listening" : "Start talking to BETU"}
      className="group relative grid place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft/70 disabled:opacity-40"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      animate={
        listening
          ? { scale: 1 + level * 0.05 }
          : { scale: 1 }
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* expanding sound waves when listening */}
      {listening
        ? [0, 1, 2].map((i) => (
            <span
              key={i}
              className="pointer-events-none absolute inset-0 rounded-full border border-violet-soft/60 animate-pulse-ring"
              style={{
                width: ringSize,
                height: ringSize,
                animationDelay: `${i * 0.45}s`,
                opacity: 0.5 - level * 0.2,
              }}
            />
          ))
        : null}

      {/* glass body */}
      <motion.span
        className={cn(
          "relative grid place-items-center rounded-full border backdrop-blur-xl transition-all duration-300",
          dims,
          listening
            ? "border-violet-soft/80 bg-gradient-to-b from-violet-deep/70 to-indigo-betu/70 shadow-glow-violet-lg"
            : "border-white/25 bg-white/10 shadow-glow-mix group-hover:border-violet-soft/60 group-hover:bg-white/15"
        )}
        style={{
          boxShadow: listening
            ? `0 0 ${60 + level * 90}px rgba(139,92,246,${0.5 + level * 0.4})`
            : undefined,
        }}
      >
        <Mic
          size={iconSize}
          className={cn(
            "transition-colors",
            listening ? "text-white" : "text-white/90"
          )}
        />
        {/* pulsing center dot while listening */}
        {listening ? (
          <motion.span
            className="absolute inset-2 rounded-full border border-white/30"
            animate={{ scale: [1, 1 + level * 0.18], opacity: [0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          />
        ) : null}
      </motion.span>
    </motion.button>
  );
}