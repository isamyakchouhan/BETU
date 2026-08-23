import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  BetuCommand,
  ChatMessage,
  MemoryItem,
  PersonalityId,
  VoiceSettings,
} from "./types";

export interface BetuState {
  onboarded: boolean;
  userName: string;
  aiName: string;
  personality: PersonalityId;
  customPersonality: string;
  voice: VoiceSettings;
  wakeWord: string;
  wakeWordEnabled: boolean;
  commands: BetuCommand[];
  memories: MemoryItem[];
  conversationCount: number;
  voiceMinutes: number;
  messages: ChatMessage[];
  focusMode: boolean;
  pendingAction: { commandId: string; trigger: string } | null;
  reducedMotion: boolean;

  completeOnboarding: () => void;
  setUserName: (name: string) => void;
  setAiName: (name: string) => void;
  setPersonality: (p: PersonalityId) => void;
  setCustomPersonality: (text: string) => void;
  setVoice: (patch: Partial<VoiceSettings>) => void;
  setWakeWord: (w: string) => void;
  setWakeWordEnabled: (on: boolean) => void;
  setReducedMotion: (on: boolean) => void;

  addCommand: (cmd: BetuCommand) => void;
  updateCommand: (id: string, patch: Partial<BetuCommand>) => void;
  deleteCommand: (id: string) => void;
  toggleCommand: (id: string) => void;

  addMemory: (item: MemoryItem) => void;
  editMemory: (id: string, content: string) => void;
  deleteMemory: (id: string) => void;
  clearMemories: () => void;

  addMessage: (msg: ChatMessage) => void;
  setMessages: (msgs: ChatMessage[]) => void;
  clearMessages: () => void;
  bumpConversations: () => void;
  addVoiceMinutes: (m: number) => void;
  setFocusMode: (on: boolean) => void;
  setPendingAction: (p: { commandId: string; trigger: string } | null) => void;
}

const defaultVoice: VoiceSettings = {
  profile: "aira",
  style: "Warm",
  speed: 1.0,
  expressiveness: 1.0,
  language: "English",
};

export const useBetu = create<BetuState>()(
  persist(
    (set) => ({
      onboarded: false,
      userName: "",
      aiName: "BETU",
      personality: "friendly",
      customPersonality: "",
      voice: defaultVoice,
      wakeWord: "Hey BETU",
      wakeWordEnabled: false,
      commands: [],
      memories: [],
      conversationCount: 0,
      voiceMinutes: 0,
      messages: [],
      focusMode: false,
      pendingAction: null,
      reducedMotion: false,

      completeOnboarding: () => set({ onboarded: true }),
      setUserName: (name) => set({ userName: name }),
      setAiName: (name) => set({ aiName: name || "BETU" }),
      setPersonality: (p) => set({ personality: p }),
      setCustomPersonality: (text) => set({ customPersonality: text }),
      setVoice: (patch) =>
        set((s) => ({ voice: { ...s.voice, ...patch } })),
      setWakeWord: (w) => set({ wakeWord: w }),
      setWakeWordEnabled: (on) => set({ wakeWordEnabled: on }),
      setReducedMotion: (on) => set({ reducedMotion: on }),

      addCommand: (cmd) => set((s) => ({ commands: [cmd, ...s.commands] })),
      updateCommand: (id, patch) =>
        set((s) => ({
          commands: s.commands.map((c) =>
            c.id === id ? { ...c, ...patch } : c
          ),
        })),
      deleteCommand: (id) =>
        set((s) => ({ commands: s.commands.filter((c) => c.id !== id) })),
      toggleCommand: (id) =>
        set((s) => ({
          commands: s.commands.map((c) =>
            c.id === id ? { ...c, enabled: !c.enabled } : c
          ),
        })),

      addMemory: (item) => set((s) => ({ memories: [item, ...s.memories] })),
      editMemory: (id, content) =>
        set((s) => ({
          memories: s.memories.map((m) =>
            m.id === id ? { ...m, content } : m
          ),
        })),
      deleteMemory: (id) =>
        set((s) => ({ memories: s.memories.filter((m) => m.id !== id) })),
      clearMemories: () => set({ memories: [] }),

      addMessage: (msg) =>
        set((s) => ({
          messages: [...s.messages, msg].slice(-80),
        })),
      setMessages: (msgs) =>
        set((s) => ({ messages: msgs.slice(-80) })),
      clearMessages: () => set({ messages: [] }),
      bumpConversations: () =>
        set((s) => ({ conversationCount: s.conversationCount + 1 })),
      addVoiceMinutes: (m) =>
        set((s) => ({ voiceMinutes: s.voiceMinutes + Math.round(m * 10) / 10 })),
      setFocusMode: (on) => set({ focusMode: on }),
      setPendingAction: (p) => set({ pendingAction: p }),
    }),
    {
      name: "betu-store",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return window.localStorage;
      }),
      partialize: (s) => ({
        onboarded: s.onboarded,
        userName: s.userName,
        aiName: s.aiName,
        personality: s.personality,
        customPersonality: s.customPersonality,
        voice: s.voice,
        wakeWord: s.wakeWord,
        wakeWordEnabled: s.wakeWordEnabled,
        commands: s.commands,
        memories: s.memories,
        conversationCount: s.conversationCount,
        voiceMinutes: s.voiceMinutes,
        messages: s.messages,
        focusMode: s.focusMode,
        pendingAction: s.pendingAction,
        reducedMotion: s.reducedMotion,
      }),
    }
  )
);

export function buildExportData(s: BetuState) {
  return {
    exportedAt: new Date().toISOString(),
    app: "BETU",
    profile: {
      userName: s.userName,
      aiName: s.aiName,
      personality: s.personality,
      customPersonality: s.customPersonality,
      voice: s.voice,
      wakeWord: s.wakeWord,
    },
    commands: s.commands,
    memories: s.memories,
    stats: {
      conversations: s.conversationCount,
      voiceMinutes: s.voiceMinutes,
    },
  };
}