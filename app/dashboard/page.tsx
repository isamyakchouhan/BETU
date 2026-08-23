"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  AudioLines,
  SquareTerminal,
  Brain,
  Mic2,
  ArrowRight,
} from "lucide-react";
import { useBetu, type BetuState } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { greetingNow } from "@/lib/utils";

const STATS = [
  { key: "conversationCount", label: "Conversations", icon: AudioLines },
  { key: "commands", label: "Custom Commands", icon: SquareTerminal },
  { key: "memories", label: "Memories", icon: Brain },
  { key: "voiceMinutes", label: "Voice Usage (min)", icon: Mic2 },
];

function statValue(s: BetuState, key: string) {
  if (key === "commands") return s.commands.length;
  if (key === "memories") return s.memories.length;
  if (key === "conversationCount") return s.conversationCount;
  return s.voiceMinutes.toFixed(1);
}

const QUICK = [
  { href: "/dashboard/talk", label: "Talk Now", icon: AudioLines, desc: "Start a conversation" },
  { href: "/dashboard/commands", label: "Create Command", icon: SquareTerminal, desc: "Teach BETU an action" },
  { href: "/dashboard/voice", label: "Customize Voice", icon: Mic2, desc: "Pick pitch, speed, style" },
  { href: "/dashboard/memory", label: "View Memory", icon: Brain, desc: "Manage what BETU remembers" },
];

export default function DashboardPage() {
  const s = useBetu();
  const userName = s.userName || "there";
  const aiName = s.aiName || "BETU";

  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          {greetingNow()}, {userName}.
        </h1>
        <p className="mt-1 text-sm text-white/60">
          <Badge tone="success">● {aiName} is ready</Badge>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((st, i) => (
          <motion.div
            key={st.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass rounded-2xl p-5"
          >
            <st.icon size={18} className="text-violet-soft" />
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">
              {statValue(s, st.key)}
            </p>
            <p className="mt-1 text-xs text-white/55">{st.label}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="mb-4 mt-8 font-display text-xl font-bold">Quick actions</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK.map((q, i) => (
          <Link
            key={q.label}
            href={q.href}
            className="glass group rounded-2xl p-5 transition-all duration-300 hover:border-violet-soft/40 hover:shadow-glow-violet"
          >
            <div className="flex items-center justify-between">
              <q.icon size={20} className="text-violet-soft" />
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 text-white/40"
              />
            </div>
            <p className="mt-3 font-display font-semibold">{q.label}</p>
            <p className="mt-1 text-xs text-white/55">{q.desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="mb-4 mt-8 font-display text-xl font-bold">Recent commands</h2>
      {s.commands.length === 0 ? (
        <div className="glass rounded-2xl p-6">
          <p className="text-sm text-white/60">
            No custom commands yet.{" "}
            <Link
              href="/dashboard/commands"
              className="text-violet-soft hover:underline"
            >
              Create your first command
            </Link>{" "}
            — then BETU will follow it by voice.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {s.commands.slice(0, 4).map((c) => (
            <div
              key={c.id}
              className="glass flex items-center justify-between rounded-2xl p-4"
            >
              <div>
                <p className="font-display font-semibold">{c.name}</p>
                <p className="text-xs font-mono text-white/50">"{c.trigger}"</p>
              </div>
              <Badge tone={c.enabled ? "success" : "neutral"}>
                {c.enabled ? "Enabled" : "Disabled"}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}