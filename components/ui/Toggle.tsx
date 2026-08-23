"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Toggle({
  checked,
  onChange,
  label,
  id,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  id?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      id={id}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft/70 disabled:cursor-not-allowed disabled:opacity-40",
        checked
          ? "border-violet-deep bg-gradient-to-r from-indigo-betu to-violet-deep"
          : "border-white/15 bg-white/8"
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={cn(
          "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-md",
          checked ? "left-[18px]" : "left-0.5"
        )}
      />
    </button>
  );
}