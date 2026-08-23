"use client";

/* =========================================================
   BETU — browser voice engine
   Web Speech API (STT + TTS) + mic amplitude analysis +
   barge-in interruption + opt-in wake-word phrase detection.
   Providers are swappable — swap this module for licensed
   STT/TTS/wake-word SDKs without touching the UI.
   ========================================================= */

import { useCallback, useEffect, useRef, useState } from "react";
import type { VoiceProfile, VoiceState } from "@/lib/types";
import { getSpeechVoice, refreshVoices } from "@/lib/voices";
import {
  clamp,
  delay,
  isBrowser,
  speechRecognitionAvailable,
  speechSynthesisAvailable,
} from "@/lib/utils";
import {
  setCoreEnergy,
  setCoreSpeak,
  setCoreState,
} from "@/components/core/signal";

/* ---------- minimal SpeechRecognition surface ---------- */
interface SR {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: any) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: any) => void) | null;
}

function createRecognizer(langKey: string): SR | null {
  if (!speechRecognitionAvailable()) return null;
  const w = window as unknown as Record<string, any>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec: SR = new Ctor();
  rec.lang =
    langKey === "hing" ? "en-IN" : langKey === "hi" ? "hi-IN" : "en-US";
  rec.continuous = true;
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  return rec;
}

function coreFromVoice(s: VoiceState) {
  return s === "ready"
    ? "idle"
    : s === "speaking"
      ? "speaking"
      : s === "listening"
        ? "listening"
        : s === "thinking"
          ? "thinking"
          : s === "offline"
            ? "offline"
            : "error";
}

export interface UseVoiceOptions {
  languageKey: "en" | "hi" | "hing";
  onFinalUtterance?: (text: string) => void;
  onWakeWord?: () => void;
  onInterrupted?: () => void;
  onStateChange?: (s: VoiceState) => void;
  enabled?: boolean;
}

export function useVoice(opts: UseVoiceOptions) {
  const {
    languageKey = "hing",
    onFinalUtterance,
    onWakeWord,
    onInterrupted,
    onStateChange,
    enabled = true,
  } = opts;

  const [state, setState] = useState<VoiceState>("ready");
  const [listening, setListening] = useState(false);
  const [level, setLevel] = useState(0);
  const [speakLevel, setSpeakLevelUI] = useState(0);
  const [supported, setSupported] = useState({ stt: false, tts: false });

  const stateRef = useRef<VoiceState>("ready");
  const recRef = useRef<SR | null>(null);
  const keepRecRef = useRef(false);
  const wakeModeRef = useRef(false);
  const wakePhraseRef = useRef("hey betu");
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const dataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const rafRef = useRef(0);
  const sustainedRef = useRef(0);
  const levelPrevRef = useRef(0);
  const speakLevelRef = useRef(0);
  const cancelledRef = useRef(false);

  const setVoice = useCallback(
    (s: VoiceState) => {
      stateRef.current = s;
      setState(s);
      setCoreState(coreFromVoice(s));
      onStateChange?.(s);
    },
    [onStateChange]
  );

  /* ================= microphone amplitude ================= */
  const ensureMic = useCallback(async () => {
    if (analyserRef.current) return true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
      streamRef.current = stream;
      const Ctx =
        window.AudioContext ||
        (window as unknown as Record<string, any>).webkitAudioContext;
      const ctx: AudioContext = new Ctx();
      await ctx.resume();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.6;
      ctx.createMediaStreamSource(stream).connect(analyser);
      analyserRef.current = analyser;
      dataRef.current = new Uint8Array(new ArrayBuffer(analyser.fftSize));
      return true;
    } catch {
      return false;
    }
  }, []);

  const stopAnalyser = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    analyserRef.current = null;
    dataRef.current = null;
  }, []);

  const readLevelOnce = useCallback((): number => {
    const analyser = analyserRef.current;
    if (!analyser || !dataRef.current) return 0;
    analyser.getByteTimeDomainData(dataRef.current);
    const d = dataRef.current;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
      const v = (d[i] - 128) / 128;
      sum += v * v;
    }
    return clamp(Math.min(1, Math.sqrt(sum / d.length) * 4.2));
  }, []);
/* ================= recognition (STT + wake mode) ================= */
  const stopRecognition = useCallback(() => {
    keepRecRef.current = false;
    wakeModeRef.current = false;
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setListening(false);
  }, []);

  const startRecognition = useCallback(
    (wakeMode: boolean) => {
      if (!enabled || !supported.stt) return;
      const rec = createRecognizer(languageKey);
      if (!rec) return;
      stopRecognition();
      recRef.current = rec;
      keepRecRef.current = true;
      wakeModeRef.current = wakeMode;

      rec.onresult = (e) => {
        let final = "";
        let interim = "";
        for (const r of e.results as any[]) {
          if (r.isFinal) final += r[0].transcript;
          else interim += r[0].transcript;
        }
        const text = (final || interim).trim().toLowerCase();
        if (!text) return;
        if (wakeModeRef.current) {
          const phrase = wakePhraseRef.current.toLowerCase();
          if (phrase && text.includes(phrase)) {
            onWakeWord?.();
          }
          return;
        }
        const full = (final || interim).trim();
        if (full.length > 1) onFinalUtterance?.(full);
        if (final) stopRecognition();
      };
      rec.onend = () => {
        if (keepRecRef.current) {
          try {
            rec.start();
          } catch {
            /* skip */
          }
        } else {
          setListening(false);
        }
      };
      rec.onerror = (e) => {
        if (e?.error === "not-allowed" || e?.error === "service-not-allowed") {
          keepRecRef.current = false;
          setListening(false);
          setVoice("error");
        }
      };

      try {
        rec.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    },
    [
      enabled,
      supported.stt,
      languageKey,
      stopRecognition,
      onWakeWord,
      onFinalUtterance,
      setVoice,
    ]
  );

  const startListening = useCallback(() => {
    void ensureMic();
    setVoice("listening");
    startRecognition(false);
  }, [ensureMic, setVoice, startRecognition]);

  const stopListening = useCallback(() => {
    stopRecognition();
    setLevel(0);
    setVoice("ready");
  }, [stopRecognition, setVoice]);

  const armWakeWord = useCallback(
    (phrase: string) => {
      wakePhraseRef.current = phrase || "hey betu";
      void ensureMic();
      startRecognition(true);
    },
    [ensureMic, startRecognition]
  );

  const disarmWakeWord = useCallback(() => {
    stopRecognition();
  }, [stopRecognition]);
/* ================= TTS + interruption ================= */
  const stopSpeaking = useCallback(() => {
    cancelledRef.current = true;
    if (isBrowser && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speakLevelRef.current = 0;
    setCoreSpeak(0);
    setSpeakLevelUI(0);
    sustainedRef.current = 0;
  }, []);

  const interrupt = useCallback(() => {
    stopSpeaking();
    if (stateRef.current === "speaking") {
      onInterrupted?.();
      setVoice("listening");
      startListening();
    }
  }, [stopSpeaking, onInterrupted, setVoice, startListening]);

  const speak = useCallback(
    (
      text: string,
      optsSpeak?: {
        language?: string;
        profile?: VoiceProfile;
        rate?: number;
        pitch?: number;
        onDone?: () => void;
      }
    ) => {
      return new Promise<void>((resolve) => {
        if (!text) {
          resolve();
          return;
        }
        if (!supported.tts) {
          // Honest fallback: voice engine unavailable — show text only.
          setVoice("thinking");
          delay(500).then(() => {
            setVoice("ready");
            resolve();
          });
          return;
        }
        cancelledRef.current = false;
        setVoice("speaking");
        void ensureMic();

        const u = new SpeechSynthesisUtterance(text);
        const vLang =
          optsSpeak?.language === "Hindi" || optsSpeak?.language === "Hinglish"
            ? "hi"
            : "en";
        const voice = getSpeechVoice(
          optsSpeak?.language ?? "en",
          optsSpeak?.profile ?? "aira"
        );
        if (voice) u.voice = voice;
        u.lang = voice?.lang ?? (vLang === "hi" ? "hi-IN" : "en-IN");
        u.rate = optsSpeak?.rate ?? 1;
        u.pitch = optsSpeak?.pitch ?? 1;
        u.volume = 1;

        // Speech amplitude envelope → AI Core pulses with the voice.
        let kicked = false;
        const wordClk = setInterval(() => {
          if (cancelledRef.current) return;
          if (window.speechSynthesis.speaking) {
            kicked = true;
            const level = 0.35 + 0.65 * Math.abs(Math.sin(Date.now() / 120));
            speakLevelRef.current = level;
            setCoreSpeak(level);
            setSpeakLevelUI(level);
          } else if (kicked) {
            clearInterval(wordClk);
          }
        }, 80);

        u.onboundary = () => {
          if (cancelledRef.current) return;
          const level = 0.55 + Math.random() * 0.45;
          speakLevelRef.current = level;
          setCoreSpeak(level);
          setSpeakLevelUI(level);
        };

        const cleanup = () => {
          clearInterval(wordClk);
          speakLevelRef.current = 0;
          setCoreSpeak(0);
          setSpeakLevelUI(0);
        };

        u.onend = () => {
          cleanup();
          setVoice("ready");
          resolve();
          optsSpeak?.onDone?.();
        };
        u.onerror = (e) => {
          cleanup();
          if (e?.error === "canceled" || e?.error === "interrupted") {
            setVoice("listening");
            startListening();
          } else {
            setVoice("ready");
          }
          resolve();
        };

        window.speechSynthesis.speak(u);
      });
    },
    [supported.tts, setVoice, ensureMic, startListening]
  );

  const toggleListening = useCallback(() => {
    if (stateRef.current === "listening") {
      stopListening();
      return;
    }
    if (stateRef.current === "speaking") {
      interrupt();
      return;
    }
    startListening();
  }, [stopListening, interrupt, startListening]);

  /* ================= level polling + barge-in ================= */
  useEffect(() => {
    if (stateRef.current !== "listening" && stateRef.current !== "speaking") {
      return;
    }
    let lastUpdate = 0;
    const tick = () => {
      const now = performance.now();
      const raw = readLevelOnce();
      if (stateRef.current === "listening") {
        const smoothed = levelPrevRef.current * 0.7 + raw * 0.3;
        levelPrevRef.current = smoothed;
        setCoreEnergy(smoothed);
        if (now - lastUpdate > 90) {
          lastUpdate = now;
          setLevel(smoothed);
        }
      } else if (stateRef.current === "speaking") {
        if (raw > 0.45) {
          sustainedRef.current += 1;
          if (sustainedRef.current >= 3) {
            sustainedRef.current = 0;
            interrupt();
          }
        } else {
          sustainedRef.current = Math.max(0, sustainedRef.current - 1);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [state, readLevelOnce, interrupt]);

  /* ================= init / cleanup ================= */
  useEffect(() => {
    if (!isBrowser) return;
    refreshVoices();
    const onVoiceList = () => refreshVoices();
    window.speechSynthesis?.addEventListener?.("voiceschanged", onVoiceList);
    setSupported({
      stt: speechRecognitionAvailable(),
      tts: speechSynthesisAvailable(),
    });
    return () => {
      window.speechSynthesis?.removeEventListener?.("voiceschanged", onVoiceList);
      window.speechSynthesis?.cancel();
      stopRecognition();
      stopAnalyser();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    state,
    listening,
    level,
    speakLevel,
    supported,
    startListening,
    stopListening,
    toggleListening,
    stopSpeaking,
    interrupt,
    speak,
    armWakeWord,
    disarmWakeWord,
    setWakePhrase: (p: string) => {
      wakePhraseRef.current = p;
    },
  };
}