"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import AiCoreNoSSR from "@/components/core/AiCoreNoSSR";
import { useBetu } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { PERSONALITIES } from "@/lib/voices";
import type { PersonalityId } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAME_IDEAS = ["BETU", "Nova", "Astra", "Echo", "Luna"];
const STEPS = ["Name", "Personality", "Voice", "Ready"];

export default function OnboardingPage() {
  const store = useBetu();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState(store.userName);
  const [aiName, setAiName] = useState(store.aiName);
  const [personality, setPersonality] = useState(store.personality);
  const [voicePick, setVoicePick] = useState<"atlas" | "aira">(
    store.voice.profile
  );

  const next = () => {
    if (step === 0) {
      store.setUserName(userName.trim() || "Friend");
      store.setAiName(aiName.trim() || "BETU");
    }
    if (step === 1) store.setPersonality(personality);
    if (step === 2) store.setVoice({ profile: voicePick });
    if (step === 3) {
      store.completeOnboarding();
      router.push("/dashboard");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  };

  /* ★CONTENT★ */
  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-10">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-violet-deep/20 blur-[140px]" />

      <div className="relative z-10 mb-8">
        <Logo size={34} />
      </div>

      <ol className="relative z-10 mb-8 flex items-center gap-2" aria-label="Onboarding progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-2">
            <span
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold transition-colors",
                i < step
                  ? "border-violet-soft/70 bg-violet-deep/40 text-white"
                  : i === step
                    ? "border-violet-soft bg-violet-deep text-white"
                    : "border-white/15 bg-white/5 text-white/40"
              )}
            >
              {i < step ? <Check size={14} /> : i + 1}
            </span>
            <span className={cn("hidden text-xs sm:block", i === step ? "text-white" : "text-white/40")}>
              {label}
            </span>
            {i < STEPS.length - 1 ? <span className="h-px w-6 bg-white/15" /> : null}
          </li>
        ))}
      </ol>

      <div className="relative z-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
          >
            {step === 0 ? (
              <StepName userName={userName} setUserName={setUserName} aiName={aiName} setAiName={setAiName} />
            ) : step === 1 ? (
              <StepPersonality selection={personality} setSelection={setPersonality} />
            ) : step === 2 ? (
              <StepVoice pick={voicePick} setPick={setVoicePick} />
            ) : (
              <StepDone ai={aiName.trim() || "BETU"} userName={userName.trim() || "Friend"} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-8 flex w-full max-w-2xl items-center justify-between">
        <div>
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))}>
              <ArrowLeft size={16} /> Back
            </Button>
          ) : (
            <Link href="/" className="text-sm text-white/50 hover:text-white">
              ← Back home
            </Link>
          )}
        </div>
        <Button onClick={next}>
          {step === 3 ? "Meet your AI ✨" : "Continue"}
          {step < 3 ? <ArrowRight size={16} /> : null}
        </Button>
      </div>

      <div className="relative z-10 mt-6">
        <DemoBadge />
      </div>
    </div>
  );
}

/* ★STEPS★ */

function StepName({
  userName,
  setUserName,
  aiName,
  setAiName,
}: {
  userName: string;
  setUserName: (s: string) => void;
  aiName: string;
  setAiName: (s: string) => void;
}) {
  return (
    <div className="glass rounded-3xl p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-violet-soft">
        Step 01 — Name
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
        What should I call you?
      </h1>
      <input
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        aria-label="Your name"
        placeholder="Your name"
        className="field-input mt-6"
      />
      <h2 className="mt-9 font-display text-xl font-bold md:text-2xl">
        What should you call your AI?
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {NAME_IDEAS.map((n) => (
          <button
            key={n}
            onClick={() => setAiName(n)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              aiName === n
                ? "border-violet-soft/70 bg-violet-deep/30 text-white"
                : "border-white/10 bg-white/5 text-white/60 hover:border-white/25"
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <input
        value={aiName}
        onChange={(e) => setAiName(e.target.value)}
        aria-label="AI name"
        placeholder="BETU"
        className="field-input mt-3"
      />
    </div>
  );
}

function StepPersonality({
  selection,
  setSelection,
}: {
  selection: PersonalityId;
  setSelection: (p: PersonalityId) => void;
}) {
  return (
    <div className="glass rounded-3xl p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-violet-soft">
        Step 02 — Personality
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
        How should BETU behave?
      </h1>
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {PERSONALITIES.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setSelection(o.id)}
            className={cn(
              "rounded-2xl border p-3 text-left transition-all",
              selection === o.id
                ? "border-violet-soft/70 bg-violet-deep/25"
                : "border-white/10 bg-white/4 hover:border-white/25"
            )}
          >
            <span className="text-lg">{o.emoji}</span>
            <p className="mt-1.5 text-sm font-semibold">{o.label}</p>
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs text-white/45">
        Custom lets you write exact behaviour later in Personality settings.
      </p>
    </div>
  );
}

function StepVoice({
  pick,
  setPick,
}: {
  pick: "atlas" | "aira";
  setPick: (p: "atlas" | "aira") => void;
}) {
  const preview = (sample: string) => {
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(sample);
    u.lang = "en-US";
    u.rate = 0.96;
    window.speechSynthesis?.speak(u);
  };

  return (
    <div className="glass rounded-3xl p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-violet-soft">
        Step 03 — Voice
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
        Choose BETU&apos;s voice.
      </h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          { id: "atlas", name: "ATLAS", g: "Male", attr: "Deep • Warm • Intelligent" },
          { id: "aira", name: "AIRA", g: "Female", attr: "Soft • Sweet • Warm" },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setPick(c.id as "atlas" | "aira");
              preview(c.id === "atlas" ? "Hi, I'm Atlas. Let's talk." : "Hi, I'm Aira. Let's talk.");
            }}
            className={cn(
              "rounded-3xl border p-6 text-left transition-all",
              pick === c.id
                ? "border-violet-soft/70 bg-violet-deep/20 shadow-glow-violet"
                : "border-white/10 bg-white/4 hover:border-white/25"
            )}
          >
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-violet-soft">
              {c.g} <span>▶ Preview</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold">{c.name}</h2>
            <p className="mt-1 text-sm text-white/55">{c.attr}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepDone({ ai, userName }: { ai: string; userName: string }) {
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-8 text-center">
      <div className="pointer-events-none absolute inset-0 bg-aurora opacity-70" />
      <div className="relative mx-auto aspect-square w-48">
        <AiCoreNoSSR state="idle" style={{ width: "100%", height: "100%" }} />
      </div>
      <h1 className="relative mt-2 font-display text-4xl font-bold tracking-tight text-glow">
        Meet your AI, {ai}.
      </h1>
      <p className="relative mt-4 text-sm text-white/65">
        {userName}, everything is set. {ai} is ready to talk, remember and
        follow your commands — in your chosen voice.
      </p>
    </div>
  );
}