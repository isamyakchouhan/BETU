"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { VOICE_PROFILES } from "@/lib/voices";
import { cn } from "@/lib/utils";

export default function VoiceSection() {
  const [playing, setPlaying] = useState<string | null>(null);

  const preview = (id: string, sample: string) => {
    if (playing === id) {
      window.speechSynthesis?.cancel();
      setPlaying(null);
      return;
    }
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(sample);
    u.lang = "en-US";
    u.rate = 0.96;
    u.onend = () => setPlaying(null);
    u.onerror = () => setPlaying(null);
    setPlaying(id);
    window.speechSynthesis?.speak(u);
  };

  return (
    <section id="voice" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/5 top-24 h-72 w-72 rounded-full bg-electric/10 blur-[110px]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="05 — Premium voices"
          title={<>Choose BETU&apos;s voice.</>}
          subtitle="Two licensed-grade voices — warm, expressive and clear. Natural conversation, not robotic TTS."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {VOICE_PROFILES.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={cn(
                "glass relative overflow-hidden rounded-3xl p-8 transition-all duration-300",
                playing === v.id
                  ? "border-violet-soft/60 shadow-glow-violet"
                  : "hover:border-white/20"
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500",
                  playing === v.id && "opacity-100"
                )}
                style={{
                  background:
                    v.gender === "Female"
                      ? "radial-gradient(60% 60% at 80% 20%, rgba(56,189,248,0.18), transparent 70%)"
                      : "radial-gradient(60% 60% at 80% 20%, rgba(139,92,246,0.2), transparent 70%)",
                }}
              />
              <div className="flex items-start justify-between">
                <div>
                  <Badge tone={v.gender === "Male" ? "violet" : "electric"}>
                    {v.gender}
                  </Badge>
                  <h3 className="mt-4 font-display text-4xl font-bold tracking-tight">
                    {v.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/55">{v.tagline}</p>
                </div>
                <button
                  onClick={() => preview(v.id, v.sample)}
                  aria-label={playing === v.id ? "Stop preview" : `Preview ${v.name} voice`}
                  className={cn(
                    "grid h-14 w-14 place-items-center rounded-full border transition-all duration-300",
                    playing === v.id
                      ? "border-violet-soft/70 bg-violet-deep/40 shadow-glow-violet"
                      : "border-white/20 bg-white/5 hover:bg-white/10"
                  )}
                >
                  {playing === v.id ? (
                    <Pause size={20} />
                  ) : (
                    <Play size={20} className="ml-0.5" />
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {v.attributes.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
                <Volume2 size={14} />
                <span className="font-mono">{v.personality}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-white/40">
          Voices use licensed/authorized synthetic providers only. We never
          imitate real people.
        </p>
      </div>
    </section>
  );
}