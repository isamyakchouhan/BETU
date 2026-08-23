"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown, Sparkles } from "lucide-react";
import AiCoreNoSSR from "@/components/core/AiCoreNoSSR";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { StatusText } from "@/components/ui/StatusText";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.12 * i, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_72%_62%_at_50%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-deep/25 blur-[140px] animate-aurora" />
      <div className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-electric/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/4 -right-40 h-[420px] w-[420px] rounded-full bg-indigo-betu/20 blur-[120px]" />

      {/* The floating AI Core */}
      <motion.div
        initial={{ opacity: 0, scale: 0.55 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative z-0 mx-auto aspect-square w-[min(88vw,34rem)] md:w-[min(68vw,40rem)]"
      >
        <AiCoreNoSSR
          state="idle"
          quality="high"
          style={{ width: "100%", height: "100%" }}
        />
      </motion.div>

      {/* scrims to keep the copy readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-abyss to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 z-10 h-44 bg-gradient-to-t from-abyss to-transparent bottom-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto -mt-[34vw] max-w-3xl text-center md:-mt-[30rem]">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-deep/40 bg-violet-deep/15 px-4 py-1.5 backdrop-blur-xl"
        >
          <Sparkles size={13} className="text-violet-soft" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-violet-soft">
            Your personal AI voice companion
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display text-6xl font-bold leading-none tracking-tight text-white text-glow md:text-8xl"
        >
          Meet BETU.
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-3 font-display text-2xl font-semibold text-transparent md:text-4xl bg-clip-text bg-gradient-to-r from-violet-soft via-electric-soft to-white"
        >
          Your Voice. Your Companion.
        </motion.p>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
        >
          Talk naturally. Create commands. Customize its personality. Give your
          AI a voice and make it truly yours.
        </motion.p>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href="/onboarding">
            <Button size="lg" className="w-full sm:w-auto">
              Create Your BETU
            </Button>
          </Link>
          <Link href="#demo">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              Talk to BETU
            </Button>
          </Link>
        </motion.div>

        <motion.button
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          onClick={() =>
            document.querySelector("#demo")?.scrollIntoView({ behavior: "smooth" })
          }
          className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-xl transition-colors hover:border-violet-soft/40 hover:text-white"
          aria-label="Try saying Hey BETU — go to the live demo"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Try saying: <span className="font-medium text-white">“Hey BETU”</span>
        </motion.button>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/30"
        aria-hidden
      >
        <ChevronDown size={22} />
      </motion.div>
    </section>
  );
}