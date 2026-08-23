"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg" | "icon" | "icon-sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-electric to-violet-deep text-white shadow-glow-violet hover:shadow-glow-violet-lg border border-white/20",
  secondary:
    "bg-white/10 text-white border border-white/15 backdrop-blur-xl hover:bg-white/15 hover:border-white/25",
  ghost:
    "bg-transparent text-white/80 border border-transparent hover:bg-white/5 hover:text-white",
  outline:
    "bg-transparent text-white border border-white/20 hover:border-violet-soft/60 hover:text-violet-soft",
  danger:
    "bg-rose-500/15 text-rose-200 border border-rose-400/30 hover:bg-rose-500/25",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-lg gap-1.5",
  md: "h-11 px-6 text-sm rounded-xl gap-2",
  lg: "h-13 px-8 py-3.5 text-base rounded-2xl gap-2",
  icon: "h-12 w-12 rounded-full justify-center",
  "icon-sm": "h-9 w-9 rounded-lg justify-center",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "inline-flex cursor-pointer select-none items-center justify-center font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft/70 disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}