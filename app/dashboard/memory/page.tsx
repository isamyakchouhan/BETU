"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2, Download, Eraser, X, Save } from "lucide-react";
import { useState } from "react";
import { useBetu } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { buildExportData } from "@/lib/store";
import { downloadJSON, timeAgo } from "@/lib/utils";

const KIND_TONE: Record<string, "violet" | "electric" | "success" | "neutral"> = {
  preference: "violet",
  note: "electric",
  command: "success",
  personality: "neutral",
};

export default function MemoryPage() {
  const store = useBetu();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const startEdit = (id: string, content: string) => {
    setEditingId(id);
    setDraft(content);
  };

  const saveEdit = () => {
    if (editingId && draft.trim()) store.editMemory(editingId, draft.trim());
    setEditingId(null);
    setDraft("");
  };

  return (
    <div className="px-6 pb-28 pt-8 md:px-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Memory Center
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Everything BETU remembers — because you chose to save it. Edit or
          delete anything, anytime.
        </p>
      </div>

      {/* controls */}
      <div className="mb-6 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={() => store.clearMemories()}
        >
          <Eraser size={16} /> Clear all memory
        </Button>
        <Button
          variant="secondary"
          onClick={() => downloadJSON("betu-export.json", buildExportData(store))}
        >
          <Download size={16} /> Export my data
        </Button>
      </div>

      {/* memory list */}
      {store.memories.length === 0 ? (
        <div className="glass rounded-3xl p-8 text-center">
          <p className="font-display text-lg font-bold">Nothing saved yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/55">
            Tell BETU something with “remember that …” and it will appear here,
            ready for you to view, edit or delete.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {store.memories.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="glass flex flex-col gap-3 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge tone={KIND_TONE[m.kind] ?? "neutral"}>{m.kind}</Badge>
                <span className="text-[11px] font-mono text-white/40">
                  {timeAgo(m.createdAt)}
                </span>
              </div>

              {editingId === m.id ? (
                <div className="space-y-3">
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={3}
                    aria-label="Edit memory"
                    className="field-input resize-none py-2.5"
                  />
                  <div className="flex gap-2">
                    <Button onClick={saveEdit} size="sm">
                      <Save size={14} /> Save
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-white/80">
                  {m.content}
                </p>
              )}

              {editingId !== m.id ? (
                <div className="mt-auto flex justify-end gap-2">
                  <button
                    onClick={() => startEdit(m.id, m.content)}
                    aria-label="Edit memory"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => store.deleteMemory(m.id)}
                    aria-label="Delete memory"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-rose-400/30 bg-rose-500/10 text-rose-200"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ) : null}
            </motion.div>
          ))}
        </div>
      )}

      <p className="mt-8 text-xs text-white/40">
        🔐 Memories live locally in your browser. Nothing sensitive is ever
        silently stored.
      </p>
    </div>
  );
}