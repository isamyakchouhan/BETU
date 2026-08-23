import type {
  BetuCommand,
  CommandActionKind,
  EngineContext,
  EngineResult,
} from "./types";
import {
  BORED_RESPONSES,
  BYE_RESPONSES,
  DEFAULT_FALLBACK,
  GREETING_RESPONSES,
  HINGLISH_FILLER,
  INTERESTING_FACTS,
  MOOD_CHEERS,
  MOOD_GREAT_RESPONSES,
  THANKS_RESPONSES,
  WHAT_CAN_YOU_DO_RESPONSES,
  WHO_ARE_YOU_RESPONSES,
  goodMorningResponse,
  goodNightResponse,
  weatherMock,
} from "./engineData";
import { containsAny, normalizePhrase, pick } from "./utils";

export type { EngineContext, EngineResult };

/* =========================================================
   BETU — local conversational engine (DEMO / default provider)
   Intent detection runs entirely on-device. A remote LLM can be
   plugged in via /api/chat without changing this interface.
   ========================================================= */

const YES_WORDS = [
  "yes", "yep", "yeah", "yup", "han", "haan", "ji", "ha", "hmm", "continue",
  "confirm", "sure", "do it", "go ahead", "go on", "okay", "ok", "karao",
];

const NO_WORDS = [
  "no", "nah", "nope", "cancel", "stop", "mat karo", "ni", "nhi",
];

function actionKind(actionLabel: string): CommandActionKind {
  const a = actionLabel.toLowerCase();
  if (a.includes("search")) return "search";
  if (a.includes("website") || a.includes("open")) return "website";
  if (a.includes("app")) return "app";
  if (a.includes("timer")) return "timer";
  if (a.includes("remind")) return "reminder";
  if (a.includes("note")) return "note";
  if (a.includes("calendar")) return "calendar";
  if (a.includes("music") || a.includes("play")) return "music";
  if (a.includes("weather")) return "weather";
  if (a.includes("focus")) return "focus";
  if (a.includes("smart")) return "smartdevice";
  return "custom";
}

function extractTimerMinutes(text: string): number | null {
  const m = text.match(/(\d+)\s*(min|sec)|for\s+(\d+)\s*(min|sec)/);
  if (m) {
    const n = Number(m[1] ?? m[3]);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

export function rememberFrom(text: string): string | null {
  const t = normalizePhrase(text);
  const markers = [
    "remember that", "remember this", "save this", "yaad rakho",
  ];
  for (const mk of markers) {
    if (t.includes(mk.replace(/\s+$/, ""))) {
      const idx = text.toLowerCase().indexOf(mk);
      return text.slice(idx + mk.length).trim() || null;
    }
  }
  return null;
}

export function reminderFrom(text: string): string | null {
  const t = normalizePhrase(text);
  const markers = [
    "remind me to", "reminder to", "remind me", "remind", "yaad dilaana",
  ];
  for (const mk of markers) {
    if (t.includes(mk.replace(/\s+$/, ""))) {
      const idx = text.toLowerCase().indexOf(mk);
      return text.slice(idx + mk.length).trim() || null;
    }
  }
  return null;
}
export function answer(text: string, ctx: EngineContext): EngineResult {
  const q = normalizePhrase(text);
  const ai = ctx.aiName || "BETU";
  const isHinglish = ctx.language === "Hinglish" || ctx.language === "Hindi";
  const filler = (): string => (isHinglish ? pick(HINGLISH_FILLER) + " " : "");
  const lastUser = ctx.history.filter((h) => h.role === "user").at(-1)?.text ?? "";

  /* ---------- pending confirmation for a sensitive command ---------- */
  if (ctx.pendingCommand) {
    const yes = YES_WORDS.some((w) => q === w || q.includes(` ${w}`));
    const no = NO_WORDS.some((w) => q.includes(w));
    if (yes) {
      return {
        text: ctx.pendingCommand.response || "Done. I've taken care of it.",
        actionType: actionKind(ctx.pendingCommand.action),
        action: ctx.pendingCommand.action,
        executed: true,
        commandId: ctx.pendingCommand.id,
      };
    }
    if (no) {
      return { text: "No problem — cancelling that." };
    }
    return {
      text: `Should I go ahead with "${ctx.pendingCommand.action}"? Just say yes or no.`,
    };
  }

  /* ---------- custom commands ---------- */
  for (const cmd of ctx.commands) {
    if (!cmd.enabled) continue;
    const trig = normalizePhrase(cmd.trigger);
    if (trig && trig.length >= 3 && q.includes(trig)) {
      if (cmd.confirm) {
        return {
          text: `You asked me to ${cmd.action.toLowerCase()}. Should I continue?`,
          pendingCommand: cmd,
        };
      }
      return {
        text: cmd.response || "Done. I've taken care of it.",
        actionType: actionKind(cmd.action),
        action: cmd.action,
        executed: true,
        commandId: cmd.id,
      };
    }
  }

  /* ---------- memory intents ---------- */
  const remembered = rememberFrom(text);
  if (remembered) {
    return {
      text: `Got it. I'll remember it — it's in your Memory Center whenever you want to edit or delete it.`,
      actionType: "memory",
      action: `Saved memory · ${remembered.slice(0, 40)}`,
      executed: true,
    };
  }
  const reminded = reminderFrom(text);
  if (reminded && /remind|yaad/.test(q)) {
    return {
      text: `Done. Reminder set — "${reminded.slice(0, 56)}". I'll remind you at the right time.`,
      actionType: "reminder",
      action: `Reminder · ${reminded.slice(0, 40)}`,
      executed: true,
    };
  }
  if (
    containsAny(q, [
      "what do you remember",
      "what do you know about me",
      "what have you remembered",
      "yaad kya rakha",
    ])
  ) {
    const count = ctx.memories.length;
    if (count === 0) {
      return {
        text: `Right now I don't have any saved memories. Tell me something with "remember that" and I'll keep it for you.`,
      };
    }
    return {
      text: `I have ${count} saved memory item${count > 1 ? "s" : ""} in your Memory Center. A few:${ctx.memories
        .slice(0, 4)
        .map((m) => `\n· ${m.content}`)
        .join("")}`,
    };
  }

  /* ---------- time / weather ---------- */
  if (
    containsAny(q, ["what time", "time hai", "time batao", "whats the time"])
  ) {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    return { text: `${filler()}It's ${now}.` };
  }
  if (
    containsAny(q, ["weather", "mausam", "temperature", "kitni garam"])
  ) {
    return { text: weatherMock("your area") };
  }

  /* ---------- capabilities / identity ---------- */
  if (
    containsAny(q, [
      "what can you do",
      "what can u do",
      "what do you do",
      "tum kya kar sakte",
    ])
  ) {
    return { text: pick(WHAT_CAN_YOU_DO_RESPONSES) };
  }
  if (containsAny(q, ["who are you", "kaun ho", "aap kaun", "what are you"])) {
    return { text: pick(WHO_ARE_YOU_RESPONSES(ai, ctx.personality)) };
  }
  if (containsAny(q, ["what is your name", "your name", "tumhara naam"])) {
    return {
      text: `You named me ${ai}. Say "${ctx.wakeWord ?? "Hey BETU"}" and I'll come running.`,
    };
  }
  if (containsAny(q, ["my name", "whats my name"])) {
    return ctx.userName
      ? { text: `You're ${ctx.userName} — I haven't forgotten.` }
      : { text: "You haven't told me your name yet. What should I call you?" };
  }

  /* ---------- greetings & small talk ---------- */
  if (
    containsAny(q, [
      "hey betu",
      "ok betu",
      "hello betu",
      "good morning betu",
      "namaste betu",
    ])
  ) {
    return { text: pick(GREETING_RESPONSES) };
  }
  if (containsAny(q, ["good morning", "subah", "morning"])) {
    return { text: goodMorningResponse(ai) };
  }
  if (containsAny(q, ["good night", "goodnight", "shubh ratri"])) {
    return { text: goodNightResponse(ai) };
  }
  if (
    containsAny(q, [
      "hello",
      "hey",
      "hi there",
      "hi betu",
      "namaste",
      "namaskar",
    ])
  ) {
    return { text: pick(GREETING_RESPONSES) };
  }
  if (containsAny(q, ["how are you", "kaise ho", "kya haal", "how r u"])) {
    return {
      text: isHinglish
        ? "Main bilkul shaan. Aap batao, kaisa chal raha hai?"
        : "Running on all smiles. How are you doing?",
    };
  }
  if (containsAny(q, ["i'm bored", "im bored", "bore ho", "kuch nahi hai"])) {
    return { text: pick(BORED_RESPONSES) };
  }
  if (
    containsAny(q, [
      "tell me a fact",
      "something interesting",
      "interesting",
      "kuch interesting",
      "fact batao",
    ])
  ) {
    return { text: `${filler()}${pick(INTERESTING_FACTS)}` };
  }
  if (
    containsAny(q, [
      "mood off",
      "thoda off",
      "feel sad",
      "i'm sad",
      "not good",
      "mood kharab",
      "upset",
      "depressed",
      "stress",
    ])
  ) {
    return { text: pick(MOOD_CHEERS) };
  }
  if (
    containsAny(q, [
      "good mood",
      "feeling great",
      "i'm happy",
      "im happy",
      "mood acha",
    ])
  ) {
    return { text: pick(MOOD_GREAT_RESPONSES) };
  }
  if (
    containsAny(q, ["thank you", "thanks", "shukriya", "dhanyavad"])
  ) {
    return { text: pick(THANKS_RESPONSES) };
  }
  if (
    containsAny(q, ["goodbye", "byebye", "bye ", "alvida", "see you"])
  ) {
    return { text: pick(BYE_RESPONSES) };
  }

  /* ---------- actions ---------- */
  if (
    containsAny(q, ["focus mode", "study mode", "focus kar", "deep focus"])
  ) {
    return ctx.focusMode
      ? { text: "Focus mode is already on. Stay locked in.", actionType: "focus", action: "Enable Focus Mode", executed: true }
      : { text: "Sure. Starting your focus mode.", actionType: "focus", action: "Enable Focus Mode", executed: true };
  }
  if (
    containsAny(q, ["turn off focus", "focus off", "band karo focus", "stop focus"])
  ) {
    return { text: "Focus mode is off. You did great.", actionType: "focus", action: "Disable Focus Mode", executed: true };
  }
  if (
    containsAny(q, ["set a timer", "set timer", "timer for", "put a timer"])
  ) {
    const mins = extractTimerMinutes(text);
    const dur = mins ?? 5;
    return {
      text: `Timer set for ${dur} minute${dur > 1 ? "s" : ""}. I'll ping you when it's done.`,
      actionType: "timer",
      action: `Timer · ${dur} min`,
      executed: true,
    };
  }
  if (
    containsAny(q, [
      "play music",
      "play song",
      "music chalao",
      "song chalao",
      "play something",
    ])
  ) {
    return {
      text: "Opening music for you. (Demo — connect the Music integration for real playback.)",
      actionType: "music",
      action: "Play music",
      executed: true,
    };
  }
  if (q.startsWith("open ") || q.startsWith("open the ")) {
    const target = text
      .replace(/^.*?\bopen\s+(the\s+)?/i, "")
      .trim()
      .replace(/\s+/g, "");
    if (target) {
      return {
        text: `Opening ${target} for you.`,
        actionType: "website",
        action: `Open ${target}`,
        executed: true,
      };
    }
  }
  if (containsAny(q, ["search for", "search the web", "google ", "search"])) {
    return {
      text: "Searching that for you.",
      actionType: "search",
      action: "Search web",
      executed: true,
    };
  }

  /* ---------- follow-ups / continuation ---------- */
  if (
    lastUser &&
    containsAny(q, ["actually", "forget that", "forget it", "change"])
  ) {
    return {
      text: `Absolutely. Here's something you might like — ${pick(INTERESTING_FACTS)}`,
    };
  }
  if (/^(hm+|hn+|umm+|ah+|haan)/.test(q)) {
    return {
      text: isHinglish
        ? "Hmm, bilkul. Bolo na — kya socha?"
        : "Hmm, keep going. I'm listening.",
    };
  }

  return { text: DEFAULT_FALLBACK(ai, ctx.personality) };
}