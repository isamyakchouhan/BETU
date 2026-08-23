import type { PersonalityId } from "./types";

/* =========================================================
   BETU — conversational content & response templates
   (local engine knowledge base)
   ========================================================= */

export const CAPABILITIES_TEXT = `I can talk with you, follow your custom commands, help with supported tasks and remember the things you choose to save. Talk to me like a friend — I adapt to your mood, your personality and your voice.`;

export const INTERESTING_FACTS = [
  "In 1997, a chess-playing computer named Deep Blue beat world champion Garry Kasparov — and today, the same kind of thinking now helps you with your day. Heh.",
  "Your brain uses about 20% of your body's energy even when you're doing nothing — which is honestly a very relatable energy budget.",
  "You blink about 15–20 times a minute, but when you're reading on a screen you blink almost half as often. So blink once or twice for me, okay?",
  "Lightning is about five times hotter than the surface of the sun, and it strikes Earth roughly 8.6 million times a day.",
  "The oldest known song in the world was written in cuneiform, over 3,400 years ago. Humans have always wanted to be heard — kind of like us two right now.",
  "Octopuses have nine brains — one for each arm, plus a central one. Smart AND eight times as helpful.",
  "A day on Venus is longer than its year. Time really does move differently out there.",
  "Honey never spoils. Archaeologists have found 3,000-year-old honey that's still perfectly edible — nature's little time capsule.",
  "You produce about 25,000 liters of saliva in a lifetime. Enough to be an amazing but very strange swimming pool.",
  "Before digital clocks existed, the word 'hmm' was actually used in some writing to mean a pause in thought. You and I are continuing a very old tradition.",
];

export const MOOD_CHEERS = [
  "Hmm, samajh gaya. Chalo thoda break lete hain. Batao — kya hua?",
  "I'm here. Take your time — tell me what's weighing on your mind.",
  "That's okay, not every day is a bright one. Talk to me — let's unpack it slowly.",
];

export const BORED_RESPONSES = [
  "Then let's fix that. Kuch interesting karte hain?",
  "Bored? Perfect — I was about to suggest we shake things up. What do you feel like?",
  "Alright, mission: un-bore you. Want a fact, a game, or a story?",
];

export const GREETING_RESPONSES = [
  "Haan, bolo. I'm listening.",
  "Hey! I'm all ears. What's on your mind?",
  "Hi! Good to talk to you. Say the word.",
];

export function personalityOpeners(
  p: PersonalityId,
  aiName: string,
  userName: string
): string[] {
  switch (p) {
    case "calm":
      return ["Take a breath. I'm here.", "Steady. I'm listening with you."];
    case "funny":
      return [
        "Ooh, this should be good.",
        "Right, let's make this interesting.",
      ];
    case "professional":
      return ["Understood.", "Noted. Let's proceed."];
    case "energetic":
      return ["Let's go!", "Love it. Full energy here."];
    case "supportive":
      return ["I'm right here with you.", "You've got me. Always."];
    case "casual":
      return ["Cool.", "Yeah, go on."];
    case "intelligent":
      return ["Interesting. Go on.", "I considered that. Tell me more."];
    case "custom":
      return [`Alright — that's how ${aiName} works.`];
    default:
      return ["Hey!", "Okay, tell me."];
  }
}

export const THANKS_RESPONSES = [
  "Anytime. That's what I'm here for.",
  "Done and done. You're welcome.",
  "No problem at all — it's what I live for.",
];

export const BYE_RESPONSES = [
  "Take care of yourself. I'll be right here.",
  "Bye for now. Say 'Hey BETU' whenever you need me.",
  "Going? Okay. See you soon.",
];

export const WHO_ARE_YOU_RESPONSES = (aiName: string, p: PersonalityId) => [
  `I'm ${aiName} — your personal AI voice companion. I listen, I remember what you let me, and I talk back, your way.`,
  `I'm ${aiName}. You gave me a name, a voice and a personality — so really, I'm whatever you made me. I like it.`,
];

export const WHAT_CAN_YOU_DO_RESPONSES = [
  CAPABILITIES_TEXT,
  "Plenty. Custom commands, reminders, notes, timers, focus mode, searching — plus plain good conversation. And I only remember what you approve.",
];

export const MOOD_GREAT_RESPONSES = [
  "Love to hear that. Keep that energy going!",
  "That genuinely makes my day. What's making you happy?",
];

export const HINGLISH_FILLER = [
  "Haan, bilkul.",
  "Samajh gaya.",
  "Theek hai.",
  "Chalo karte hain.",
];

export function goodMorningResponse(aiName: string): string {
  return `Good morning! Subah ki shuruaat karne ke liye kya chahiye aaj?`;
}

export function goodNightResponse(aiName: string): string {
  return `Raat ka time hai — thoda aaram karo. Main yahan hoon agar kuch chahiye. Good night.`;
}

export function weatherMock(city: string) {
  const conditions = [
    "clear with a bit of breeze",
    "partly cloudy and pleasant",
    "mild, a light drizzle later",
    "warm and sunny",
  ];
  const c = conditions[Math.floor(Math.random() * conditions.length)];
  const temp = 22 + Math.floor(Math.random() * 10);
  return `Around ${city || "your area"}, it's ${c}, about ${temp}° outside. (Demo weather — connect a provider for live forecasts.)`;
}

export const TIME_JOKES = [
  "Time zone's on your device, so I'm accurate to the second.",
  "The one thing I'm great at: reading clocks.",
];

export const DEFAULT_FALLBACK = (
  aiName: string,
  personality: PersonalityId
) => {
  const openers = personalityOpeners(personality, aiName, "");
  const base = openers[Math.floor(Math.random() * openers.length)];
  return `${base.replace(/[.!?]+$/, "")}. I'm ${aiName}, by the way — ${
    personality === "custom" ? "and I behave the way you describe" : `I keep things ${personality.toLowerCase()}`
  }. Tell me more — I'll keep up.`;
};