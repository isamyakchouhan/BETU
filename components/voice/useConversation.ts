"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useBetu } from "@/lib/store";
import { answer, type EngineResult } from "@/lib/engine";
import { useVoice } from "./useVoice";
import { setCoreState } from "@/components/core/signal";
import { delay, uid } from "@/lib/utils";
import type { ChatMessage, EngineContext } from "@/lib/types";

export interface UseConversationOptions {
  /** Write transcript + usage into the persisted store. */
  persist?: boolean;
}

export interface ConversationToast {
  id: string;
  text: string;
}

const STARTER: ChatMessage[] = [
  {
    id: uid("m"),
    role: "betu",
    text: "Haan, bolo. I'm listening.",
    at: Date.now(),
  },
];

function buildContext(): EngineContext {
  const s = useBetu.getState();
  const pending = s.pendingAction
    ? s.commands.find((c) => c.id === s.pendingAction?.commandId) ?? null
    : null;
  return {
    userName: s.userName,
    aiName: s.aiName,
    language: s.voice.language,
    personality: s.personality,
    customPersonality: s.customPersonality,
    commands: s.commands,
    memories: s.memories,
    history: s.messages.slice(-6).map((m) => ({
      role: m.role === "user" ? "user" : "betu",
      text: m.text,
    })),
    focusMode: s.focusMode,
    wakeWord: s.wakeWord,
    pendingCommand: pending,
  };
}

export function useConversation(opts: UseConversationOptions = {}) {
  const { persist = true } = opts;
  const store = useBetu();
  const [transcript, setTranscript] = useState<ChatMessage[]>(STARTER);
  const [busy, setBusy] = useState(false);
  const [toasts, setToasts] = useState<ConversationToast[]>([]);

  const actorRef = useRef<(text: string) => Promise<void>>(async () => {});
  const wakeHandlerRef = useRef<() => Promise<void>>(async () => {});
  const transcriptRef = useRef<ChatMessage[]>(STARTER);
  const busyRef = useRef(false);
  const startOfTurnRef = useRef(0);

  const pushToast = useCallback((text: string) => {
    const id = uid("toast");
    setToasts((t) => [...t, { id, text }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 3600);
  }, []);

  const langKey: "en" | "hi" | "hing" =
    store.voice.language === "Hindi" ? "hi" : "hing";

  const voice = useVoice({
    languageKey: langKey,
    onFinalUtterance: (t) => void actorRef.current(t),
    onWakeWord: () => void wakeHandlerRef.current(),
    onInterrupted: () => {
      setCoreState("listening");
      pushToast("Caught that — I'm listening.");
    },
  });

  /* ---------- transcript helpers ---------- */
  const commit = useCallback(
    (msgs: ChatMessage[]) => {
      transcriptRef.current = msgs;
      setTranscript(msgs);
      if (persist) useBetu.getState().setMessages(msgs);
    },
    [persist]
  );

  const appendUserMsg = useCallback(
    (text: string) => {
      commit([
        ...transcriptRef.current,
        { id: uid("m"), role: "user", text, at: Date.now() },
      ]);
    },
    [commit]
  );

  const appendBetuMsg = useCallback(
    (text: string, action?: string, executed?: boolean) => {
      commit([
        ...transcriptRef.current,
        {
          id: uid("m"),
          role: "betu",
          text,
          action,
          executed: executed !== false,
          at: Date.now(),
        },
      ]);
    },
    [commit]
  );

  /* ---------- side-effect executor ---------- */
  const performAction = useCallback(
    async (r: EngineResult) => {
      const s = useBetu.getState();
      const kind = r.actionType ?? "none";
      const label = r.action ?? "";

      switch (kind) {
        case "focus": {
          const disable = /disable|off|band/.test(label.toLowerCase());
          s.setFocusMode(!disable);
          pushToast(`Focus Mode ${disable ? "off" : "on"} ✓`);
          break;
        }
        case "timer": {
          const match = label.match(/(\d+)/);
          const mins = match ? Number(match[1]) : 5;
          if (persist) {
            window.setTimeout(() => {
              pushToast(`⏰ Timer for ${mins} min — done. BETU ping.`);
            }, mins * 60 * 1000);
          }
          break;
        }
        case "website": {
          const target = label.replace(/^Open\s+/i, "");
          if (target && /^[a-z0-9.-]+$/.test(target)) {
            window.open(`https://${target}.com`, "_blank", "noopener");
          }
          break;
        }
        case "search": {
          const last = useBetu.getState().messages.at(-1)?.text ?? "";
          window.open(
            `https://www.google.com/search?q=${encodeURIComponent(last)}`,
            "_blank",
            "noopener"
          );
          break;
        }
        case "memory": {
          const content = label.replace(/^Saved memory ·\s*/, "");
          if (content) {
            s.addMemory({
              id: uid("mem"),
              kind: "preference",
              content,
              createdAt: Date.now(),
            });
            pushToast(`Saved to Memory Center ✓`);
          }
          break;
        }
        case "reminder": {
          const content = label.replace(/^Reminder ·\s*/, "");
          if (content) {
            s.addMemory({
              id: uid("rem"),
              kind: "note",
              content: `Reminder — ${content}`,
              createdAt: Date.now(),
            });
            pushToast("Reminder saved ✓");
          }
          break;
        }
        case "music": {
          pushToast("Music action (DEMO) — connect the service to play.");
          break;
        }
        default:
          break;
      }
    },
    [persist, pushToast]
  );

  /* ---------- the actor: full turn loop ---------- */
  const actor = useCallback(
    async (text: string) => {
      const raw = (text ?? "").trim();
      if (!raw || busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      startOfTurnRef.current = Date.now();

      appendUserMsg(raw);
      const s = useBetu.getState();
      s.setPendingAction(null); // refreshed below if needed
      setCoreState("thinking");

      await delay(420 + Math.random() * 460);

      const result = answer(raw, buildContext());
      if (result.pendingCommand && !result.executed) {
        s.setPendingAction({
          commandId: result.pendingCommand.id,
          trigger: raw,
        });
      }

      await performAction(result);
      appendBetuMsg(result.text, result.action ?? undefined, result.executed);

      if (persist) {
        s.addMessage({
          id: uid("c"),
          role: "user",
          text: raw,
          at: Date.now(),
        });
        s.addMessage({
          id: uid("c"),
          role: "betu",
          text: result.text,
          at: Date.now(),
          action: result.action,
        });
        s.bumpConversations();
        s.addVoiceMinutes((Date.now() - startOfTurnRef.current) / 60000);
      }

      busyRef.current = false;
      setBusy(false);

      const s2 = useBetu.getState();
      const pitch =
        s2.voice.expressiveness > 1.2
          ? 1.15
          : s2.voice.expressiveness < 0.7
            ? 0.88
            : 1;
      await voice.speak(result.text, {
        language: s2.voice.language,
        profile: s2.voice.profile,
        rate: s2.voice.speed,
        pitch,
      });
    },
    [appendUserMsg, appendBetuMsg, performAction, persist, voice]
  );
  actorRef.current = actor;

  /* ---------- wake-word reaction ---------- */
  const handleWake = useCallback(async () => {
    if (busyRef.current) return;
    await voice.speak("Haan, bolo. I'm listening.");
    appendBetuMsg("I'm listening.");
    if (voice.supported.stt) {
      window.setTimeout(() => voice.startListening(), 220);
    }
  }, [voice, appendBetuMsg]);
  wakeHandlerRef.current = handleWake;

  const enableWakeWord = useCallback(() => {
    voice.armWakeWord(useBetu.getState().wakeWord);
  }, [voice]);

  const disableWakeWord = useCallback(() => {
    voice.disarmWakeWord();
  }, [voice]);

  const testCommand = useCallback((trigger: string) => {
    void actorRef.current(trigger);
  }, []);

  const chatInput = useCallback((text: string) => {
    void actorRef.current(text);
  }, []);

  const resetTranscript = useCallback(() => {
    const msgs = [STARTER[0]];
    transcriptRef.current = msgs;
    setTranscript(msgs);
    if (persist) useBetu.getState().clearMessages();
  }, [persist]);

  useEffect(() => {
    voice.setWakePhrase(store.wakeWord);
  }, [store.wakeWord, voice]);

  return {
    transcript,
    toasts,
    busy,
    state: voice.state,
    listening: voice.listening,
    level: voice.level,
    speakLevel: voice.speakLevel,
    supported: voice.supported,
    toggleListening: voice.toggleListening,
    startListening: voice.startListening,
    stopListening: voice.stopListening,
    stopSpeaking: voice.stopSpeaking,
    speak: voice.speak,
    enableWakeWord,
    disableWakeWord,
    testCommand,
    chatInput: (t: string) => {
      void actorRef.current(t);
    },
    resetTranscript,
    voice,
  };
}