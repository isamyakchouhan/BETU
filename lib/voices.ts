import type { PersonalityOption, VoiceProfile } from "./types";

export const PERSONALITIES: PersonalityOption[] = [
  {
    id: "friendly",
    label: "Friendly",
    blurb: "Warm, approachable, easy to talk to — like a good friend.",
    emoji: "🤝",
    tone: "Warm + Casual + Cheerful",
  },
  {
    id: "calm",
    label: "Calm",
    blurb: "Slow, steady and soothing. Perfect for winding down.",
    emoji: "🌙",
    tone: "Gentle + Steady + Peaceful",
  },
  {
    id: "intelligent",
    label: "Intelligent",
    blurb: "Sharp, precise and insightful. Answers with depth.",
    emoji: "🧠",
    tone: "Sharp + Precise + Thoughtful",
  },
  {
    id: "funny",
    label: "Funny",
    blurb: "Playful, witty and light. Conversations with a smile.",
    emoji: "😄",
    tone: "Playful + Witty + Light",
  },
  {
    id: "professional",
    label: "Professional",
    blurb: "Polished, organized and reliable. Gets things done.",
    emoji: "💼",
    tone: "Polished + Organized + Reliable",
  },
  {
    id: "energetic",
    label: "Energetic",
    blurb: "Bright, upbeat and motivating. High energy, high care.",
    emoji: "⚡",
    tone: "Bright + Upbeat + Motivating",
  },
  {
    id: "supportive",
    label: "Supportive",
    blurb: "Caring and encouraging. Always on your side.",
    emoji: "🫂",
    tone: "Caring + Encouraging + Loyal",
  },
  {
    id: "casual",
    label: "Casual",
    blurb: "Relaxed, short and natural. No formality, no fluff.",
    emoji: "😌",
    tone: "Relaxed + Short + Natural",
  },
  {
    id: "custom",
    label: "Custom",
    blurb: "Describe exactly how BETU should behave — in your words.",
    emoji: "✨",
    tone: "Your rules",
  },
];

export const LANGUAGES = [
  { id: "English", key: "en", label: "English" },
  { id: "Hindi", key: "hi", label: "Hindi" },
  { id: "Hinglish", key: "hing", label: "Hinglish" },
];

export const VOICE_STYLES = [
  "Warm",
  "Calm",
  "Friendly",
  "Professional",
  "Energetic",
  "Casual",
  "Soft",
];

export const SPEED_LABELS: { value: number; label: string }[] = [
  { value: 0.7, label: "Slow" },
  { value: 1.0, label: "Normal" },
  { value: 1.3, label: "Fast" },
];

export const EXPRESSIVENESS_LABELS: { value: number; label: string }[] = [
  { value: 0.5, label: "Low" },
  { value: 1.0, label: "Natural" },
  { value: 1.8, label: "High" },
];

export const VOICE_PROFILES: {
  id: VoiceProfile;
  name: string;
  gender: "Male" | "Female";
  tagline: string;
  attributes: string[];
  personality: string;
  sample: string;
}[] = [
  {
    id: "atlas",
    name: "ATLAS",
    gender: "Male",
    tagline: "The confident, intelligent male companion.",
    attributes: ["Deep", "Warm", "Intelligent"],
    personality: "Confident + Warm + Intelligent + Calm",
    sample:
      "Hi, I'm Atlas. Take your time — talk to me like I'm a friend. I'm listening.",
  },
  {
    id: "aira",
    name: "AIRA",
    gender: "Female",
    tagline: "The soft, expressive female companion.",
    attributes: ["Soft", "Sweet", "Warm"],
    personality: "Sweet + Warm + Intelligent + Elegant + Comforting",
    sample:
      "Hi, I'm Aira. It's lovely to talk with you. Go ahead — I'm right here.",
  },
];
/** =========================================================
 * Voice selection for the browser SpeechSynthesis engine.
 * BETU keeps voice providers modular — this is the local/default provider.
 * Swap this module for a licensed provider (e.g. ElevenLabs) behind the same API.
 * ========================================================= */
let cachedVoices: SpeechSynthesisVoice[] = [];

export function refreshVoices() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }
}

export function getAllVoices(): SpeechSynthesisVoice[] {
  if (cachedVoices.length === 0 && typeof window !== "undefined") {
    refreshVoices();
  }
  return cachedVoices;
}

function voicePrefScore(v: SpeechSynthesisVoice, langKey: string): number {
  const name = v.name.toLowerCase();
  let score = 0;
  if (v.lang.toLowerCase().startsWith(langKey)) score += 100;
  if (name.includes("natural")) score += 30;
  if (name.includes("enhanced")) score += 10;
  if (name.includes("online")) score += 8;
  if (v.localService) score += 4;
  return score;
}

/** Cheap heuristic — browser voices rarely expose gender metadata. */
function genderMatch(voice: SpeechSynthesisVoice, preferred: "male" | "female") {
  const name = voice.name.toLowerCase();
  const femaleNames = [
    "female", "woman", "samantha", "victoria", "karen", "zira", "susan",
    "kalpana", "natasha", "aria", "jenny", "ava", "heera",
  ];
  const maleNames = [
    "male", "man", "david", "mark", "daniel", "alex", "fred", "george",
    "olson", "ryan", "christopher", "eric", "brian", "prem", "prerit",
  ];
  if (preferred === "female" && femaleNames.some((n) => name.includes(n)))
    return 1;
  if (preferred === "male" && maleNames.some((n) => name.includes(n))) return 1;
  return 0;
}

export function getSpeechVoice(
  language: string,
  profile: VoiceProfile
): SpeechSynthesisVoice | null {
  const langKey = language === "Hinglish" || language === "Hindi" ? "hi" : "en";
  const all = getAllVoices();
  if (all.length === 0) return null;

  const preferred = profile === "atlas" ? "male" : "female";
  const sorted = [...all].sort((a, b) => {
    const scoreDiff = voicePrefScore(b, langKey) - voicePrefScore(a, langKey);
    if (scoreDiff !== 0) return scoreDiff;
    const genderDiff = genderMatch(b, preferred) - genderMatch(a, preferred);
    if (genderDiff !== 0) return genderDiff;
    return b.lang.length - a.lang.length;
  });

  const top = sorted[0];
  if (genderMatch(top, preferred) === 1) return top;
  const gendered = sorted.find((v) => genderMatch(v, preferred) === 1);
  return gendered ?? top;
}

export function describeVoice(profile: VoiceProfile) {
  return VOICE_PROFILES.find((p) => p.id === profile) ?? VOICE_PROFILES[1];
}