"use client";

import { motion } from "framer-motion";
import { Plug, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const INTEGRATIONS = [
  { name: "Google Calendar", emoji: "📅", status: "Connect", connected: false },
  { name: "Spotify", emoji: "🎧", status: "Connect", connected: false },
  { name: "YouTube", emoji: "▶️", status: "Connect", connected: false },
  { name: "Weather", emoji: "🌤️", status: "Connect", connected: false },
  { name: "Notes", emoji: "📝", status: "Connected", connected: true },
  { name: "Reminders", emoji: "⏰", status: "Connected", connected: true },
  { name: "Email", emoji: "✉️", status: "Connect", connected: false },
  { name: "Smart Home", emoji: "🏠", status: "Connect", connected: false },
];

export default function IntegrationsPage() {
  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Integrations
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Connect the services BETU can act on. All flows use secure OAuth —
          keys stay on the server, never in your browser.
        </p>
      </div>

      <div className="mb-8 flex items-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4">
        <Lock size={16} className="text-electric-soft" />
        <p className="text-sm text-white/70">
          Backend keys are held server-side. Integrations are exercised through
          protected API routes with permission checks — voice commands can
          never bypass them.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INTEGRATIONS.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.04, 0.4) }}
            className="glass flex flex-col gap-3 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{s.emoji}</span>
              <Badge tone={s.connected ? "success" : "neutral"}>
                {s.status}
              </Badge>
            </div>
            <h3 className="font-display font-semibold">{s.name}</h3>
            <button
              disabled={s.connected}
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plug size={14} />
              {s.connected ? "Connected" : "Connect via OAuth"}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}