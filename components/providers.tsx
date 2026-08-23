"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { setCoreReduced } from "@/components/core/signal";
import { prefersReducedMotion } from "@/lib/utils";

export function Providers({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      setCoreReduced(mq.matches);
    };
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      {children}
    </MotionConfig>
  );
}