"use client";

import { motion } from "framer-motion";
import { Play, Pause, AudioLines, Trash2 } from "lucide-react";
import { useState } from "react";
import { useBetu } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Slider } from "@/components/ui/Slider";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import { VOICE_PROFILES, VOICE_STYLES, LANGUAGES } from "@/lib/voices";
import { cn } from "@/lib/utils";

export default function VoicePage() {
  const store = useBetu();
  const v = store.voice;
  const [playing, setPlaying] = useState(false);
  const [consent, setConsent] = useState(false);

  const preview = () => {
    if (playing) {
      window.speechSynthesis?.cancel();
      setPlaying(false);
      return;
    }
    const p =
      VOICE_PROFILES.find((x) => x.id === v.profile) ?? VOICE_PROFILES[0];
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(p.sample);
    u.lang =
      v.language === "Hindi" || v.language === "Hinglish" ? "hi-IN" : "en-US";
    u.rate = v.speed;
    u.pitch = v.expressiveness > 1.2 ? 1.15 : v.expressiveness < 0.7 ? 0.88 : 1;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis?.speak(u);
  };

  /* ★VOICECARDS★ */
  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-4">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Choose BETU&apos;s voice.
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Pick a male or female profile, then tune style, speed and
          expressiveness to feel truly yours.
        </p>
      </div>

      {/* voice cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {VOICE_PROFILES.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => store.setVoice({ profile: p.id })}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "glass rounded-3xl p-6 text-left transition-all duration-300",
              v.profile === p.id
                ? "border-violet-soft/60 shadow-glow-violet"
                : "hover:border-white/20"
            )}
          >
            <div className="flex items-center justify-between">
              <Badge tone={p.gender === "Male" ? "violet" : "electric"}>
                {p.gender}
              </Badge>
              <span
                className={cn(
                  "relative h-4 w-4 rounded-full transition-colors",
                  v.profile === p.id
                    ? "bg-violet-deep shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                    : "border border-white/30 bg-white/20"
                )}
              />
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
              {p.name}
            </h2>
            <p className="mt-1 text-sm text-white/55">{p.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.attributes.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {a}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] font-mono text-white/40">
              {p.personality}
            </p>
          </motion.button>
        ))}
      </div>

      {/* ★TUNE★ */}
      <div className="mt-8 glass rounded-3xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Tune the voice</h2>
          <Button variant="secondary" size="sm" onClick={preview}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? "Stop preview" : "Preview voice"}
          </Button>
        </div>

        <StylePicker
          value={v.style}
          options={VOICE_STYLES}
          onChange={(style) => store.setVoice({ style })}
        />

        <Slider
          label="Speed"
          value={v.speed}
          min={0.6}
          max={1.4}
          step={0.05}
          onChange={(speed) => store.setVoice({ speed })}
          display={speedLabel(v.speed)}
        />

        <Slider
          label="Expressiveness"
          value={v.expressiveness}
          min={0}
          max={2}
          step={0.1}
          onChange={(expressiveness) => store.setVoice({ expressiveness })}
          display={varianceLabel(v.expressiveness)}
        />

        <div>
          <p className="mb-2 text-sm text-white/70">Language</p>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                onClick={() => store.setVoice({ language: l.id })}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  v.language === l.id
                    ? "border-violet-soft/70 bg-violet-deep/30 text-white"
                    : "border-white/10 bg-white/5 text-white/65 hover:border-white/25"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* consent / create my voice */}
      <div className="mt-8 glass rounded-3xl p-6">
        <h2 className="font-display text-xl font-bold">Create My Voice</h2>
        <p className="mt-1 text-sm text-white/55">
          Create a personalized AI voice using an authorized voice sample.
        </p>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/4 p-4">
          <Toggle
            checked={consent}
            onChange={setConsent}
            label="Voice ownership consent"
          />
          <div className="text-sm leading-relaxed text-white/75">
            I confirm that I own this voice or have explicit permission to use
            it.
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="secondary" disabled={!consent}>
            <AudioLines size={16} /> Record voice sample
          </Button>
          <Button variant="secondary" disabled={!consent}>
            Upload sample
          </Button>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-rose-400/30 bg-rose-500/5 p-4">
          <Trash2 size={16} className="text-rose-300" />
          <p className="text-sm text-white/60">
            Delete recording · Delete voice · Delete voice model — fully
            erasable, no impersonation.
          </p>
        </div>
      </div>
    </div>
  );
}

function speedLabel(v: number) {
  return v < 0.85 ? "Slow" : v < 1.15 ? "Normal" : "Fast";
}

function varianceLabel(v: number) {
  return v < 0.7 ? "Low" : v < 1.4 ? "Natural" : "High";
}

function StylePicker({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (s: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm text-white/70">Style</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              value === o
                ? "border-violet-soft/70 bg-violet-deep/30 text-white"
                : "border-white/10 bg-white/5 text-white/65 hover:border-white/25"
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}