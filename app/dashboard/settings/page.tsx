"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Download, Mic, LogOut } from "lucide-react";
import { useBetu } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import { buildExportData } from "@/lib/store";
import { downloadJSON } from "@/lib/utils";

export default function SettingsPage() {
  const store = useBetu();
  const router = useRouter();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Wake word, privacy, security and data controls.
        </p>
      </div>

      {/* wake word */}
      <section className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold">Wake word</h2>
            <p className="mt-0.5 text-sm text-white/55">
              Say this phrase to activate BETU from idle (detected locally, in
              your browser).
            </p>
          </div>
          <Toggle
            checked={store.wakeWordEnabled}
            onChange={store.setWakeWordEnabled}
            label="Enable wake word"
          />
        </div>
        <input
          value={store.wakeWord}
          onChange={(e) => store.setWakeWord(e.target.value)}
          aria-label="Wake word phrase"
          placeholder="Hey BETU"
          className="field-input mt-4 max-w-sm"
        />
        <p className="mt-2 font-mono text-[11px] text-white/45">
          Examples: “Hey BETU” · “Okay BETU” · “Hey {store.aiName}”
        </p>
      </section>

      {/* security */}
      <section className="glass mt-4 rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold">Security</h2>
        <div className="mt-3 space-y-3">
          <SecRow label="Authentication" value="Local session (no account needed)" />
          <SecRow label="API keys" value="Server-side only — never in the browser" />
          <SecRow label="Voice consent" value="Required before custom voice creation" />
          <SecRow label="Memory controls" value="View · edit · delete · clear · export" />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => downloadJSON("betu-export.json", buildExportData(store))}>
            <Download size={16} /> Export my data
          </Button>
        </div>
      </section>

      {/* data */}
      <section className="glass mt-4 rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold text-rose-200">
          Danger zone
        </h2>
        <p className="mt-1 text-sm text-white/55">
          Permanently erase all BETU data on this device — name, personality,
          voice, commands, memories.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button
            variant="danger"
            onClick={() => {
              if (!confirmReset) {
                setConfirmReset(true);
                return;
              }
              localStorage.removeItem("betu-store");
              router.push("/onboarding");
            }}
          >
            <Trash2 size={16} />
            {confirmReset ? "Tap again to confirm erase" : "Erase all BETU data"}
          </Button>
          <Badge tone="warn">Irreversible</Badge>
        </div>
      </section>

      {/* session */}
      <section className="glass mt-4 flex items-center justify-between rounded-2xl p-5">
        <div>
          <h2 className="font-display text-lg font-bold">Session</h2>
          <p className="text-sm text-white/55">
            Sign out and restart onboarding as a new user.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => router.push("/")}
        >
          <LogOut size={16} /> Leave app
        </Button>
      </section>
    </div>
  );
}

function SecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/8 bg-white/4 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-white/85">{label}</p>
        <p className="text-xs text-white/50">{value}</p>
      </div>
      <Badge tone="success">Active</Badge>
    </div>
  );
}