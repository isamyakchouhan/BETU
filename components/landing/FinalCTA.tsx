"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AiCoreNoSSR from "@/components/core/AiCoreNoSSR";
import { Button } from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-28">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-deep/25 blur-[140px]" />

      {/* glowing core behind content */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center opacity-50">
        <div className="relative aspect-square w-[min(90vw,46rem)]">
          <AiCoreNoSSR
            state="idle"
            quality="low"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-violet-soft">
          One last step
        </p>
        <h2 className="mt-5 font-display text-5xl font-bold tracking-tight text-white text-glow md:text-7xl">
          Your BETU Is Waiting.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
          Give it a name. Give it a voice. Start the conversation.
        </p>
        <div className="mt-10">
          <Link href="/onboarding">
            <Button size="lg" className="px-10 py-4 text-lg">
              Create My BETU
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}