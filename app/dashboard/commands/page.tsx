"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useBetu } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import type { BetuCommand } from "@/lib/types";
import { uid, cn } from "@/lib/utils";

const ACTIONS = [
  "Open website",
  "Open supported application",
  "Search web",
  "Set timer",
  "Create reminder",
  "Create note",
  "Save note",
  "Read calendar",
  "Show calendar",
  "Start music",
  "Pause music",
  "Search saved information",
  "Show weather",
  "Start focus mode",
  "Control supported smart devices",
  "Custom action",
];

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-violet-soft"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export default function CommandsPage() {
  const store = useBetu();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BetuCommand | null>(null);
  const [form, setForm] = useState<Partial<BetuCommand>>({});

  const resetForm = () =>
    setForm({
      name: "",
      trigger: "",
      action: ACTIONS[0],
      response: "",
      confirm: false,
      enabled: true,
    });

  const openNew = () => {
    resetForm();
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (c: BetuCommand) => {
    setForm({ ...c });
    setEditing(c);
    setOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name?.trim() || !form.trigger?.trim()) return;
    if (editing) {
      store.updateCommand(editing.id, {
        name: form.name.trim(),
        trigger: form.trigger.trim(),
        action: form.action,
        response: form.response,
        confirm: form.confirm ?? false,
      });
    } else {
      store.addCommand({
        id: uid("cmd"),
        name: form.name.trim(),
        trigger: form.trigger.trim(),
        action: form.action ?? ACTIONS[0],
        url: form.url,
        response:
          form.response ||
          `Done. ${String(form.action ?? ACTIONS[0]).toLowerCase()}.`,
        confirm: form.confirm ?? false,
        enabled: true,
        createdAt: Date.now(),
      });
    }
    setOpen(false);
  };

  /* ★GRID★ */
  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Command Builder
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Teach BETU your own voice commands. Sensitive actions ask first.
          </p>
        </div>
        <Button onClick={openNew} className="shrink-0">
          <Plus size={16} /> New Command
        </Button>
      </div>

      {store.commands.length === 0 ? (
        <div className="glass flex flex-col items-center justify-center gap-4 rounded-3xl p-10 text-center">
          <p className="font-display text-xl font-bold">No commands yet</p>
          <p className="text-sm text-white/55">
            Create a command like “start my study mode”, then say it out loud.
          </p>
          <Button onClick={openNew}>
            <Plus size={16} /> Create your first command
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {store.commands.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              className={cn(
                "glass flex flex-col gap-4 rounded-2xl p-5",
                !c.enabled && "opacity-50"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-bold leading-tight">
                  {c.name}
                </h3>
                <Badge tone={c.enabled ? "success" : "neutral"}>
                  {c.enabled ? "On" : "Off"}
                </Badge>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-violet-soft">
                  Trigger
                </p>
                <p className="text-sm text-white/75">“{c.trigger}”</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-violet-soft">
                  Action
                </p>
                <p className="text-sm text-white/75">{c.action}</p>
              </div>
              {c.response ? (
                <p className="text-sm italic text-white/55">{c.response}</p>
              ) : null}
              {c.confirm ? (
                <p className="text-xs text-amber-300/90">
                  ⚠ Confirmation required
                </p>
              ) : null}

              <div className="mt-auto flex items-center justify-between gap-2">
                <Toggle
                  checked={c.enabled}
                  onChange={() => store.toggleCommand(c.id)}
                  label={`Toggle ${c.name}`}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(c)}
                    aria-label={`Edit ${c.name}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => store.deleteCommand(c.id)}
                    aria-label={`Delete ${c.name}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-rose-400/30 bg-rose-500/10 text-rose-200"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ★MODAL★ */}
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 grid place-items-center bg-abyss/80 p-4 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="glass relative w-full max-w-lg rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">
                {editing ? "Edit command" : "New command"}
              </h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <Field label="Command name" htmlFor="cmd-name">
                <input
                  id="cmd-name"
                  value={form.name ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Start Focus Mode"
                  className="field-input"
                />
              </Field>

              <Field label="Trigger phrase" htmlFor="cmd-trigger">
                <input
                  id="cmd-trigger"
                  value={form.trigger ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, trigger: e.target.value }))}
                  placeholder="Start my focus mode."
                  className="field-input"
                />
              </Field>

              <Field label="Action" htmlFor="cmd-action">
                <select
                  id="cmd-action"
                  value={form.action ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, action: e.target.value }))}
                  className="field-input"
                >
                  {ACTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="BETU response" htmlFor="cmd-response">
                <input
                  id="cmd-response"
                  value={form.response ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, response: e.target.value }))}
                  placeholder="Done. Focus mode is on."
                  className="field-input"
                />
              </Field>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/4 px-4 py-3">
                <div>
                  <p className="font-display text-sm font-semibold">
                    Confirmation required
                  </p>
                  <p className="text-xs text-white/55">
                    BETU always asks before consequential actions.
                  </p>
                </div>
                <Toggle
                  checked={form.confirm ?? false}
                  onChange={(v) => setForm((f) => ({ ...f, confirm: v }))}
                  label="Confirmation required"
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="flex-1">
                  {editing ? "Save changes" : "Create command"}
                </Button>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </div>
  );
}