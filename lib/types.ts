/* =========================================================
   BETU — shared type definitions
   ========================================================= */

export type CoreState =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "interrupted"
  | "error"
  | "offline";

export type VoiceState =
  | "ready"
  | "listening"
  | "thinking"
  | "speaking"
  | "offline"
  | "error";

export type VoiceProfile = "atlas" | "aira";

export type PersonalityId =
  | "friendly"
  | "calm"
  | "intelligent"
  | "funny"
  | "professional"
  | "energetic"
  | "supportive"
  | "casual"
  | "custom";

export interface PersonalityOption {
  id: PersonalityId;
  label: string;
  blurb: string;
  emoji: string;
  tone: string;
}

export type CommandActionKind =
  | "website"
  | "app"
  | "search"
  | "timer"
  | "reminder"
  | "note"
  | "calendar"
  | "music"
  | "weather"
  | "focus"
  | "smartdevice"
  | "custom";

export interface BetuCommand {
  id: string;
  name: string;
  trigger: string;
  action: string; // e.g. "Open website", "Enable Focus Mode"
  url?: string; // optional url/app for website/app actions
  response: string;
  confirm: boolean;
  enabled: boolean;
  createdAt: number;
}

export type MemoryKind = "preference" | "note" | "command" | "personality";

export interface MemoryItem {
  id: string;
  kind: MemoryKind;
  content: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "betu";
  text: string;
  at: number;
  action?: string;
  executed?: boolean;
}

export interface VoiceSettings {
  profile: VoiceProfile;
  style: string;
  speed: number; // 0.6 .. 1.4
  expressiveness: number; // 0 .. 2
  language: string; // English | Hindi | Hinglish
}

export interface EngineResult {
  text: string;
  action?: string; // human-readable action label
  actionType?: CommandActionKind | "memory" | "none";
  executed?: boolean;
  commandId?: string;
  pendingCommand?: BetuCommand | null;
}

export interface EngineContext {
  userName: string;
  aiName: string;
  language: string;
  personality: PersonalityId;
  customPersonality: string;
  commands: BetuCommand[];
  memories: MemoryItem[];
  history: { role: "user" | "betu"; text: string }[];
  focusMode: boolean;
  wakeWord?: string;
  pendingCommand?: BetuCommand | null;
}